import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ActionSchema = Schema.Unknown.annotate({ identifier: 'Action' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const ClientSchema = Schema.Struct({
  app_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1Password Extension'] }),
  ),
  app_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20127'] })),
  ip_address: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['13.227.95.22'] })),
  os_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MacOSX'] })),
  os_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.15.6'] })),
  platform_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Chrome'] })),
  platform_version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
    }),
  ),
})
  .annotate({ description: 'Metadata gathered about the client' })
  .annotate({ identifier: 'Client' })

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const CursorSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cursor to fetch more data if available or continue the polling process if required',
      jsonSchemaExamples: ['aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK'],
    }),
  ),
})
  .annotate({ description: 'Cursor' })
  .annotate({ identifier: 'Cursor' })

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const CursorCollectionSchema = (() => {
  const M0 = CursorSchema
  const M1 = Schema.Struct({
    has_more: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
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
})()
  .annotate({ description: 'Common cursor properties for collection responses' })
  .annotate({ identifier: 'CursorCollection' })

export type CursorCollection = Schema.Schema.Type<typeof CursorCollectionSchema>

export const DateTimeRFC3339Schema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({ jsonSchemaExamples: ['2020-06-11T16:32:50-03:00'] })
  .annotate({ identifier: 'DateTimeRFC3339' })

export type DateTimeRFC3339 = Schema.Schema.Type<typeof DateTimeRFC3339Schema>

export const DetailsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
      jsonSchemaExamples: ['Europe'],
    }),
  ),
})
  .annotate({ description: 'Additional information about the sign-in attempt' })
  .annotate({ identifier: 'Details' })

export type Details = Schema.Schema.Type<typeof DetailsSchema>

export const ErrorSchema = Schema.Struct({
  Error: Schema.optionalKey(
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String.annotate({ description: 'The error message.' })),
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const IntrospectionSchema = Schema.Struct({
  Features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['itemusages', 'signinattempts']],
    }),
  ),
  IssuedAt: Schema.optionalKey(DateTimeRFC3339Schema),
  UUID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Introspection' })

export type Introspection = Schema.Schema.Type<typeof IntrospectionSchema>

export const UUIDSchema = Schema.String.annotate({
  jsonSchemaExamples: ['56YE2TYN2VFYRLNSHKPW5NVT5E'],
}).annotate({ identifier: 'UUID' })

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const UserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full name', jsonSchemaExamples: ["Jack O'Neill"] }),
  ),
  uuid: Schema.optionalKey(UUIDSchema),
})
  .annotate({ description: 'User object' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ItemUsageSchema = Schema.Struct({
  action: Schema.optionalKey(ActionSchema),
  client: Schema.optionalKey(ClientSchema),
  item_uuid: Schema.optionalKey(UUIDSchema),
  timestamp: Schema.optionalKey(DateTimeRFC3339Schema),
  used_version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user: Schema.optionalKey(UserSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  vault_uuid: Schema.optionalKey(UUIDSchema),
})
  .annotate({ description: 'A single item usage object' })
  .annotate({ identifier: 'ItemUsage' })

export type ItemUsage = Schema.Schema.Type<typeof ItemUsageSchema>

export const ItemUsageItemsSchema = (() => {
  const M0 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(ItemUsageSchema)) })
  const M1 = CursorCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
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
})()
  .annotate({ description: 'An object wrapping cursor properties and a list of items usages' })
  .annotate({ identifier: 'ItemUsageItems' })

export type ItemUsageItems = Schema.Schema.Type<typeof ItemUsageItemsSchema>

export const ResetCursorSchema = Schema.Struct({
  end_time: Schema.optionalKey(DateTimeRFC3339Schema),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000)),
  ),
  start_time: Schema.optionalKey(DateTimeRFC3339Schema),
})
  .annotate({ description: 'Reset cursor' })
  .annotate({ identifier: 'ResetCursor' })

export type ResetCursor = Schema.Schema.Type<typeof ResetCursorSchema>

export const SignInAttemptSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals([
      'success',
      'credentials_failed',
      'mfa_failed',
      'modern_version_failed',
      'firewall_failed',
      'firewall_reported_success',
    ]).annotate({ jsonSchemaExamples: ['firewall_failed'] }),
  ),
  client: Schema.optionalKey(ClientSchema),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country ISO Code', jsonSchemaExamples: ['France'] }),
  ),
  details: Schema.optionalKey(DetailsSchema),
  session_uuid: Schema.optionalKey(UUIDSchema),
  target_user: Schema.optionalKey(UserSchema),
  timestamp: Schema.optionalKey(DateTimeRFC3339Schema),
  type: Schema.optionalKey(
    Schema.Literals([
      'credentials_ok',
      'mfa_ok',
      'password_secret_bad',
      'mfa_missing',
      'totp_disabled',
      'totp_bad',
      'totp_timeout',
      'u2f_disabled',
      'u2f_bad',
      'u2f_timout',
      'duo_disabled',
      'duo_bad',
      'duo_timeout',
      'duo_native_bad',
      'platform_secret_disabled',
      'platform_secret_bad',
      'platform_secret_proxy',
      'code_disabled',
      'code_bad',
      'code_timeout',
      'ip_blocked',
      'continent_blocked',
      'country_blocked',
      'anonymous_blocked',
      'all_blocked',
      'modern_version_missing',
      'modern_version_old',
    ]).annotate({ jsonSchemaExamples: ['continent_blocked'] }),
  ),
  uuid: Schema.optionalKey(UUIDSchema),
})
  .annotate({ description: 'A single sign-in attempt object' })
  .annotate({ identifier: 'SignInAttempt' })

export type SignInAttempt = Schema.Schema.Type<typeof SignInAttemptSchema>

export const SignInAttemptItemsSchema = (() => {
  const M0 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SignInAttemptSchema)) })
  const M1 = CursorCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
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
})()
  .annotate({ description: 'An object wrapping cursor properties and a list of sign-in attempts' })
  .annotate({ identifier: 'SignInAttemptItems' })

export type SignInAttemptItems = Schema.Schema.Type<typeof SignInAttemptItemsSchema>

export const JwtsaSecurityScheme = {
  bearerFormat: 'JWT-SA',
  description: 'A JWT SA token issued to this service',
  scheme: 'bearer',
  type: 'http',
}

export const CursorRequestRequestBody = {
  content: {
    'application/json': {
      examples: {
        'Continuing cursor': { $ref: '#/components/examples/Cursor' },
        'Resetting cursor': { $ref: '#/components/examples/ResetCursor' },
      },
      schema: resolver(Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema]))),
    },
  },
}
export const ItemUsagesRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }
export const SignInAttemptsRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }

export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Generic error',
}
export const IntrospectResponseResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(IntrospectionSchema)) },
  },
  description: 'Introspection object',
}
export const ItemUsagesResponseResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItemUsageItemsSchema)) },
  },
  description: 'Item usages response object',
}
export const SignInAttemptsResponseResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignInAttemptItemsSchema)) },
  },
  description: 'Sign-in attempts response object',
}
export const UnauthorizedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Unauthorized',
}

export const CursorExample = {
  summary: 'Used for continued calling with a cursor',
  value: { cursor: 'aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK' },
}
export const ResetCursorExample = {
  summary: 'Used for reseting the cursor',
  value: { limit: 100, start_time: '2021-06-11T16:32:50-03:00' },
}
