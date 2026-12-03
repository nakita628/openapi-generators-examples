import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ActionSchema = Type.Any({ ref: 'Action' })

export type Action = Static<typeof ActionSchema>

export const ClientSchema = Type.Object(
  {
    app_name: Type.Optional(Type.String({ examples: ['1Password Extension'] })),
    app_version: Type.Optional(Type.String({ examples: ['20127'] })),
    ip_address: Type.Optional(Type.String({ examples: ['13.227.95.22'] })),
    os_name: Type.Optional(Type.String({ examples: ['MacOSX'] })),
    os_version: Type.Optional(Type.String({ examples: ['10.15.6'] })),
    platform_name: Type.Optional(Type.String({ examples: ['Chrome'] })),
    platform_version: Type.Optional(
      Type.String({
        description:
          "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
      }),
    ),
  },
  { ref: 'Client', description: 'Metadata gathered about the client' },
)

export type Client = Static<typeof ClientSchema>

export const CursorSchema = Type.Object(
  {
    cursor: Type.Optional(
      Type.String({
        description:
          'Cursor to fetch more data if available or continue the polling process if required',
        examples: ['aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK'],
      }),
    ),
  },
  { ref: 'Cursor', description: 'Cursor' },
)

export type Cursor = Static<typeof CursorSchema>

export const CursorCollectionSchema = Type.Intersect(
  [
    CursorSchema,
    Type.Object({
      has_more: Type.Optional(
        Type.Boolean({
          description:
            'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
        }),
      ),
    }),
  ],
  { ref: 'CursorCollection', description: 'Common cursor properties for collection responses' },
)

export type CursorCollection = Static<typeof CursorCollectionSchema>

export const DateTimeRFC3339Schema = Type.String({
  ref: 'DateTimeRFC3339',
  format: 'date-time',
  examples: ['2020-06-11T16:32:50-03:00'],
})

export type DateTimeRFC3339 = Static<typeof DateTimeRFC3339Schema>

export const DetailsSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
        examples: ['Europe'],
      }),
    ),
  },
  { ref: 'Details', description: 'Additional information about the sign-in attempt' },
)

export type Details = Static<typeof DetailsSchema>

export const ErrorSchema = Type.Object(
  {
    Error: Type.Optional(
      Type.Object({ Message: Type.Optional(Type.String({ description: 'The error message.' })) }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const IntrospectionSchema = Type.Object(
  {
    Features: Type.Optional(
      Type.Array(Type.String(), { examples: [['itemusages', 'signinattempts']] }),
    ),
    IssuedAt: Type.Optional(DateTimeRFC3339Schema),
    UUID: Type.Optional(Type.String()),
  },
  { ref: 'Introspection' },
)

export type Introspection = Static<typeof IntrospectionSchema>

export const UUIDSchema = Type.String({ ref: 'UUID', examples: ['56YE2TYN2VFYRLNSHKPW5NVT5E'] })

export type UUID = Static<typeof UUIDSchema>

export const UserSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    name: Type.Optional(Type.String({ description: 'Full name', examples: ["Jack O'Neill"] })),
    uuid: Type.Optional(UUIDSchema),
  },
  { ref: 'User', description: 'User object' },
)

export type User = Static<typeof UserSchema>

export const ItemUsageSchema = Type.Object(
  {
    action: Type.Optional(ActionSchema),
    client: Type.Optional(ClientSchema),
    item_uuid: Type.Optional(UUIDSchema),
    timestamp: Type.Optional(DateTimeRFC3339Schema),
    used_version: Type.Optional(Type.Integer()),
    user: Type.Optional(UserSchema),
    uuid: Type.Optional(UUIDSchema),
    vault_uuid: Type.Optional(UUIDSchema),
  },
  { ref: 'ItemUsage', description: 'A single item usage object' },
)

export type ItemUsage = Static<typeof ItemUsageSchema>

export const ItemUsageItemsSchema = Type.Intersect(
  [Type.Object({ items: Type.Optional(Type.Array(ItemUsageSchema)) }), CursorCollectionSchema],
  {
    ref: 'ItemUsageItems',
    description: 'An object wrapping cursor properties and a list of items usages',
  },
)

export type ItemUsageItems = Static<typeof ItemUsageItemsSchema>

export const ResetCursorSchema = Type.Object(
  {
    end_time: Type.Optional(DateTimeRFC3339Schema),
    limit: Type.Optional(Type.Number({ minimum: 1, maximum: 1000 })),
    start_time: Type.Optional(DateTimeRFC3339Schema),
  },
  { ref: 'ResetCursor', description: 'Reset cursor' },
)

export type ResetCursor = Static<typeof ResetCursorSchema>

export const SignInAttemptSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('success'),
          Type.Literal('credentials_failed'),
          Type.Literal('mfa_failed'),
          Type.Literal('modern_version_failed'),
          Type.Literal('firewall_failed'),
          Type.Literal('firewall_reported_success'),
        ],
        { examples: ['firewall_failed'] },
      ),
    ),
    client: Type.Optional(ClientSchema),
    country: Type.Optional(Type.String({ description: 'Country ISO Code', examples: ['France'] })),
    details: Type.Optional(DetailsSchema),
    session_uuid: Type.Optional(UUIDSchema),
    target_user: Type.Optional(UserSchema),
    timestamp: Type.Optional(DateTimeRFC3339Schema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('credentials_ok'),
          Type.Literal('mfa_ok'),
          Type.Literal('password_secret_bad'),
          Type.Literal('mfa_missing'),
          Type.Literal('totp_disabled'),
          Type.Literal('totp_bad'),
          Type.Literal('totp_timeout'),
          Type.Literal('u2f_disabled'),
          Type.Literal('u2f_bad'),
          Type.Literal('u2f_timout'),
          Type.Literal('duo_disabled'),
          Type.Literal('duo_bad'),
          Type.Literal('duo_timeout'),
          Type.Literal('duo_native_bad'),
          Type.Literal('platform_secret_disabled'),
          Type.Literal('platform_secret_bad'),
          Type.Literal('platform_secret_proxy'),
          Type.Literal('code_disabled'),
          Type.Literal('code_bad'),
          Type.Literal('code_timeout'),
          Type.Literal('ip_blocked'),
          Type.Literal('continent_blocked'),
          Type.Literal('country_blocked'),
          Type.Literal('anonymous_blocked'),
          Type.Literal('all_blocked'),
          Type.Literal('modern_version_missing'),
          Type.Literal('modern_version_old'),
        ],
        { examples: ['continent_blocked'] },
      ),
    ),
    uuid: Type.Optional(UUIDSchema),
  },
  { ref: 'SignInAttempt', description: 'A single sign-in attempt object' },
)

export type SignInAttempt = Static<typeof SignInAttemptSchema>

export const SignInAttemptItemsSchema = Type.Intersect(
  [Type.Object({ items: Type.Optional(Type.Array(SignInAttemptSchema)) }), CursorCollectionSchema],
  {
    ref: 'SignInAttemptItems',
    description: 'An object wrapping cursor properties and a list of sign-in attempts',
  },
)

export type SignInAttemptItems = Static<typeof SignInAttemptItemsSchema>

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
      schema: resolver(toStandardSchemaV1(Type.Union([CursorSchema, ResetCursorSchema]))),
    },
  },
}
export const ItemUsagesRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }
export const SignInAttemptsRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }

export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Generic error',
}
export const IntrospectResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IntrospectionSchema)) } },
  description: 'Introspection object',
}
export const ItemUsagesResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemUsageItemsSchema)) } },
  description: 'Item usages response object',
}
export const SignInAttemptsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SignInAttemptItemsSchema)) },
  },
  description: 'Sign-in attempts response object',
}
export const UnauthorizedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
