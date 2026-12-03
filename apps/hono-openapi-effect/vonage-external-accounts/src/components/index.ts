import { Effect, Schema } from 'effect'

export const _401ResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ["Request header 'Authorization' missing / Invalid Token"],
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Unauthorised'] })),
}).annotate({ identifier: '401Response' })

export type _401Response = Schema.Schema.Type<typeof _401ResponseSchema>

export const _403ResponseSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Wrong authentication - You are not authorised to access this resource'],
    }),
  ),
}).annotate({ identifier: '403Response' })

export type _403Response = Schema.Schema.Type<typeof _403ResponseSchema>

export const AccountResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The provider access token (only for `messenger`)',
      jsonSchemaExamples: ['accessToken'],
    }),
  ),
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['applicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account name', jsonSchemaExamples: ['name'] }),
  ),
  provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']).annotate({
    description: 'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
    jsonSchemaExamples: ['messenger'],
  }),
}).annotate({ identifier: 'AccountResponse' })

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const MessengerAccountResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'The provider access token',
    jsonSchemaExamples: ['myAccessToken'],
  }),
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['optionalApplicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider (will be `messenger`).',
    jsonSchemaExamples: ['messenger'],
  }),
}).annotate({ identifier: 'MessengerAccountResponse' })

export type MessengerAccountResponse = Schema.Schema.Type<typeof MessengerAccountResponseSchema>

export const VSMAccountResponseSchema = Schema.Struct({
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['optionalApplicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider (will be `viber_service_msg`).',
    jsonSchemaExamples: ['viber_service_msg'],
  }),
}).annotate({ identifier: 'VSMAccountResponse' })

export type VSMAccountResponse = Schema.Schema.Type<typeof VSMAccountResponseSchema>

export const WAAccountResponseSchema = Schema.Struct({
  api_key: Schema.String.annotate({
    description: 'The external api key for this account',
    jsonSchemaExamples: ['abcd1234'],
  }),
  applications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of associated application ids',
      jsonSchemaExamples: [['optionalApplicationId']],
    }),
  ),
  external_id: Schema.String.annotate({
    description: 'The external identifier for this account',
    jsonSchemaExamples: ['12345678'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account name',
      jsonSchemaExamples: ['optionalName'],
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider (will be `whatsapp`).',
    jsonSchemaExamples: ['whatsapp'],
  }),
}).annotate({ identifier: 'WAAccountResponse' })

export type WAAccountResponse = Schema.Schema.Type<typeof WAAccountResponseSchema>

export const GetAllAccountResponseSchema = (() => {
  const M0 = MessengerAccountResponseSchema
  const M1 = VSMAccountResponseSchema
  const M2 = WAAccountResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GetAllAccountResponse' })

export type GetAllAccountResponse = Schema.Schema.Type<typeof GetAllAccountResponseSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
