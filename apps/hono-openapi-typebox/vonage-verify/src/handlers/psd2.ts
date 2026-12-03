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

export const psd2Handler = new Hono().post(
  '/psd2/:format',
  describeRoute({
    description:
      'Use Verify request to generate and send a PIN to your user to authorize a payment:\n1. Create a request to send a verification code to your user.\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n3. Use the `request_id` field in the response for the Verify check.\n(Please note that XML format is not supported for the Payment Services Directive endpoint at this time.)',
    operationId: 'verifyRequestWithPSD2',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Union([RequestResponseSchema, RequestErrorResponseSchema])),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'PSD2 (Payment Services Directive 2) Request',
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
        amount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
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
              Type.Literal('en-gb'),
              Type.Literal('bg-bg'),
              Type.Literal('cs-cz'),
              Type.Literal('da-dk'),
              Type.Literal('de-de'),
              Type.Literal('ee-et'),
              Type.Literal('el-gr'),
              Type.Literal('es-es'),
              Type.Literal('fi-fi'),
              Type.Literal('fr-fr'),
              Type.Literal('ga-ie'),
              Type.Literal('hu-hu'),
              Type.Literal('it-it'),
              Type.Literal('lv-lv'),
              Type.Literal('lt-lt'),
              Type.Literal('mt-mt'),
              Type.Literal('nl-nl'),
              Type.Literal('pl-pl'),
              Type.Literal('sk-sk'),
              Type.Literal('sl-si'),
              Type.Literal('sv-se'),
            ],
            {
              description:
                'By default, the SMS or text-to-speech (TTS) message is generated in the locale that matches the `number`. For example, the text message or TTS message for a `33*` number is sent in French. Use this parameter to explicitly control the language used.\n*Note: Voice calls in English for `bg-bg`, `ee-et`, `ga-ie`, `lv-lv`, `lt-lt`, `mt-mt`, `sk-sk`, `sk-si`',
              examples: ['es-es'],
              default: 'en-gb',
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
        payee: Type.String({
          maxLength: 18,
          description:
            'An alphanumeric string to indicate to the user the name of the recipient that they are confirming a payment to.',
          examples: ['Acme Inc'],
        }),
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
