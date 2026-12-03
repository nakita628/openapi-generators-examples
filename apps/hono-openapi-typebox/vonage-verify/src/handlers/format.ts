import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeySchema,
  ApiSecretSchema,
  RequestErrorResponseSchema,
  RequestResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const formatHandler = new Hono().post(
  '/:format',
  describeRoute({
    description:
      'Use Verify request to generate and send a PIN to your user:\n\n1. Create a request to send a verification code to your user.\n\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n\n3. Use the `request_id` field in the response for the Verify check.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
    operationId: 'verifyRequest',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'account-disabled': {
                summary: 'Account is barred',
                value: {
                  error_text:
                    'The api_key you supplied is for an account that has been barred from submitting messages.',
                  status: '8',
                },
              },
              blacklist: {
                summary: 'Blacklisted number',
                value: {
                  error_text:
                    'The number you are trying to verify is blacklisted for verification.',
                  status: '7',
                },
              },
              'cannot-process': {
                summary: 'Unable to process message',
                value: {
                  error_text:
                    'The Vonage platform was unable to process this message for the following reason: The request could not be routed.',
                  status: '6',
                },
              },
              concurrent: {
                summary: 'Concurrent verifications',
                value: {
                  error_text: 'Concurrent verifications to the same number are not allowed',
                  request_id: 'abcdef0123456789abcdef0123456789',
                  status: '10',
                },
              },
              'internal-error': {
                summary: 'Internal Error',
                value: { error_text: 'Internal Error', status: '5' },
              },
              'invalid-creds': {
                summary: 'Invalid credentials',
                value: { error_text: 'Invalid credentials were provided', status: '4' },
              },
              'invalid-param': {
                summary: 'Invalid parameter',
                value: { error_text: 'Invalid value for number', status: '3' },
              },
              'missing-param': {
                summary: 'Missing a parameter',
                value: { error_text: 'Missing api_key', status: '2' },
              },
              'not-permitted': {
                summary: 'Non-Permitted Destination',
                value: {
                  error_text:
                    'Your Vonage account is still in demo mode. While in demo mode you must add target numbers to the approved list for your account. Add funds to your account to remove this limitation.',
                  status: '29',
                },
              },
              'quota-exceeded': {
                summary: 'Quota exceeded',
                value: { error_text: 'Partner quota exceeded', status: '9' },
              },
              rejected: {
                summary: 'Rejected',
                value: {
                  error_text: 'The destination number is not in a supported network',
                  status: '15',
                },
              },
              success: {
                summary: 'Request was started',
                value: { request_id: 'abcdef0123456789abcdef0123456789', status: '0' },
              },
              throttled: {
                summary: 'Request limit exceeded',
                value: { error_text: 'Throttled', status: '1' },
              },
            },
            schema: resolver(
              toStandardSchemaV1(Type.Union([RequestResponseSchema, RequestErrorResponseSchema])),
            ),
          },
          'text/xml': {
            schema: resolver(
              toStandardSchemaV1(Type.Union([RequestResponseSchema, RequestErrorResponseSchema])),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Request a Verification',
    tags: ['Requests'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        brand: Type.String({
          maxLength: 18,
          description:
            'An 18-character alphanumeric string you can use to personalize the verification request SMS body, to help users identify your company or application name. For example: "Your `Acme Inc` PIN is ..."',
          examples: ['Acme Inc'],
        }),
        code_length: Type.Optional(
          Type.Union([Type.Literal(4), Type.Literal(6)], {
            description: 'The length of the verification code.',
            examples: [6],
            default: 4,
          }),
        ),
        country: Type.Optional(
          Type.String({
            description:
              'If you do not provide `number` in international format or you are not sure if `number` is correctly formatted, specify the two-character country code in `country`. Verify will then format the number for you.',
            examples: ['GB'],
          }),
        ),
        lg: Type.Optional(
          Type.Union(
            [
              Type.Literal('ar-xa'),
              Type.Literal('cs-cz'),
              Type.Literal('cy-cy'),
              Type.Literal('cy-gb'),
              Type.Literal('da-dk'),
              Type.Literal('de-de'),
              Type.Literal('el-gr'),
              Type.Literal('en-au'),
              Type.Literal('en-gb'),
              Type.Literal('en-in'),
              Type.Literal('en-us'),
              Type.Literal('es-es'),
              Type.Literal('es-mx'),
              Type.Literal('es-us'),
              Type.Literal('fi-fi'),
              Type.Literal('fil-ph'),
              Type.Literal('fr-ca'),
              Type.Literal('fr-fr'),
              Type.Literal('hi-in'),
              Type.Literal('hu-hu'),
              Type.Literal('id-id'),
              Type.Literal('is-is'),
              Type.Literal('it-it'),
              Type.Literal('ja-jp'),
              Type.Literal('ko-kr'),
              Type.Literal('nb-no'),
              Type.Literal('nl-nl'),
              Type.Literal('pl-pl'),
              Type.Literal('pt-br'),
              Type.Literal('pt-pt'),
              Type.Literal('ro-ro'),
              Type.Literal('ru-ru'),
              Type.Literal('sv-se'),
              Type.Literal('th-th'),
              Type.Literal('tr-tr'),
              Type.Literal('vi-vn'),
              Type.Literal('yue-cn'),
              Type.Literal('zh-cn'),
              Type.Literal('zh-tw'),
            ],
            {
              description:
                'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used for the Verify request. A list of languages is available: <https://developer.nexmo.com/verify/guides/verify-languages>',
              examples: ['en-us'],
              default: 'en-us',
            },
          ),
        ),
        next_event_wait: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 60,
                () => 'must be >= 60',
              ),
              (value) => Number(value) <= 900,
              () => 'must be <= 900',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        number: Type.String({
          description:
            'The mobile or landline phone number to verify. Unless you are setting `country` explicitly, this number must be in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
          examples: ['447700900000'],
        }),
        pin_code: Type.Optional(
          Type.String({
            description:
              'A custom PIN to send to the user. If a PIN is not provided, Verify will generate a random PIN for you. <b>This feature is not enabled by default</b> - please discuss with your Account Manager if you would like it enabled. If this feature is not enabled on your account, error status `20` will be returned.',
            examples: ['AKFG-3424'],
          }),
        ),
        pin_expiry: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 60,
                () => 'must be >= 60',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sender_id: Type.Optional(
          Type.String({
            maxLength: 11,
            description:
              'An 11-character alphanumeric string that represents the [identity of the sender](https://developer.nexmo.com/messaging/sms/guides/custom-sender-id) of the verification request. Depending on the destination of the phone number you are sending the verification SMS to, restrictions might apply.',
            examples: ['ACME'],
            default: 'VERIFY',
          }),
        ),
        workflow_id: Type.Optional(
          Type.Union(
            [
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
            ],
            {
              description:
                'Selects the predefined sequence of SMS and TTS (Text To Speech) actions to use in order to convey the PIN to your user. For example, an id of 1 identifies the workflow SMS - TTS - TTS. For a list of all workflows and their associated ids, please visit the [developer portal](https://developer.nexmo.com/verify/guides/workflows-and-events).',
              examples: [4],
              default: 1,
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
