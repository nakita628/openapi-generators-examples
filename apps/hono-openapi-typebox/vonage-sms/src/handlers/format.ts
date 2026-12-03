import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ErrorXmlSchema, SMSSchema, SMSXmlSchema } from '../components'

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
    description: 'Send an outbound SMS from your Vonage account',
    operationId: 'send-an-sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Union([SMSSchema, ErrorSchema]))),
          },
          'text/xml': {
            schema: resolver(toStandardSchemaV1(Type.Union([SMSXmlSchema, ErrorXmlSchema]))),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Send an SMS',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], {
            examples: ['json'],
            default: 'json',
          }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        'account-ref': Type.Optional(
          Type.String({
            description:
              '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
            examples: ['customer1234'],
          }),
        ),
        api_key: Type.String({
          minLength: 8,
          maxLength: 8,
          description: 'Your API key',
          examples: ['abcd1234'],
        }),
        api_secret: Type.Optional(
          Type.String({
            minLength: 6,
            maxLength: 32,
            description: 'Your API secret. Required unless `sig` is provided',
            examples: ['abcdef0123456789'],
          }),
        ),
        body: Type.Optional(
          Type.String({
            description:
              '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
            examples: ['0011223344556677'],
          }),
        ),
        callback: Type.Optional(
          Type.String({
            description:
              '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
            examples: ['https://example.com/sms-dlr'],
          }),
        ),
        'client-ref': Type.Optional(
          Type.String({
            description:
              '**Advanced**: You can optionally include your own reference of up to 100 characters.',
            examples: ['my-personal-reference'],
          }),
        ),
        'content-id': Type.Optional(
          Type.String({
            description:
              '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
            examples: ['1107457532145798767'],
          }),
        ),
        'entity-id': Type.Optional(
          Type.String({
            description:
              '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
            examples: ['1101456324675322134'],
          }),
        ),
        from: Type.String({
          description:
            "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
          examples: ['AcmeInc'],
        }),
        'message-class': Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description: '**Advanced**: The Data Coding Scheme value of the message',
          }),
        ),
        'protocol-id': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sig: Type.Optional(
          Type.String({
            minLength: 16,
            maxLength: 60,
            description:
              'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
          }),
        ),
        'status-report-req': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        text: Type.Optional(
          Type.String({
            description:
              'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
            examples: ['Hello World!'],
          }),
        ),
        to: Type.String({
          pattern: '\\d{7,15}',
          minLength: 7,
          maxLength: 15,
          description:
            'The number that the message should be sent to. Numbers are specified in E.164 format.',
          examples: ['447700900000'],
        }),
        ttl: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '259200000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 20000,
                () => 'must be >= 20000',
              ),
              (value) => Number(value) <= 604800000,
              () => 'must be <= 604800000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('text'), Type.Literal('binary'), Type.Literal('unicode')], {
            description: '**Advanced**: The format of the message body',
            examples: ['text'],
            default: 'text',
          }),
        ),
        udh: Type.Optional(
          Type.String({
            description:
              '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
            examples: ['06050415811581'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
