import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActionSchema = z.any().meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const ClientSchema = z
  .object({
    app_name: z
      .string()
      .meta({ examples: ['1Password Extension'] })
      .exactOptional(),
    app_version: z
      .string()
      .meta({ examples: ['20127'] })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({ examples: ['13.227.95.22'] })
      .exactOptional(),
    os_name: z
      .string()
      .meta({ examples: ['MacOSX'] })
      .exactOptional(),
    os_version: z
      .string()
      .meta({ examples: ['10.15.6'] })
      .exactOptional(),
    platform_name: z
      .string()
      .meta({ examples: ['Chrome'] })
      .exactOptional(),
    platform_version: z
      .string()
      .meta({
        description:
          "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata gathered about the client' })
  .meta({ ref: 'Client' })

export type Client = z.infer<typeof ClientSchema>

export const CursorSchema = z
  .object({
    cursor: z
      .string()
      .meta({
        description:
          'Cursor to fetch more data if available or continue the polling process if required',
        examples: ['aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor' })
  .meta({ ref: 'Cursor' })

export type Cursor = z.infer<typeof CursorSchema>

export const CursorCollectionSchema = z
  .intersection(
    CursorSchema,
    z.object({
      has_more: z
        .boolean()
        .meta({
          description:
            'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Common cursor properties for collection responses' })
  .meta({ ref: 'CursorCollection' })

export type CursorCollection = z.infer<typeof CursorCollectionSchema>

export const DateTimeRFC3339Schema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2020-06-11T16:32:50-03:00'] })
  .meta({ ref: 'DateTimeRFC3339' })

export type DateTimeRFC3339 = z.infer<typeof DateTimeRFC3339Schema>

export const DetailsSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
        examples: ['Europe'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional information about the sign-in attempt' })
  .meta({ ref: 'Details' })

export type Details = z.infer<typeof DetailsSchema>

export const ErrorSchema = z
  .object({
    Error: z
      .object({ Message: z.string().meta({ description: 'The error message.' }).exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const IntrospectionSchema = z
  .object({
    Features: z
      .array(z.string())
      .meta({ examples: [['itemusages', 'signinattempts']] })
      .exactOptional(),
    IssuedAt: DateTimeRFC3339Schema.exactOptional(),
    UUID: z.string().exactOptional(),
  })
  .meta({ ref: 'Introspection' })

export type Introspection = z.infer<typeof IntrospectionSchema>

export const UUIDSchema = z
  .string()
  .meta({ examples: ['56YE2TYN2VFYRLNSHKPW5NVT5E'] })
  .meta({ ref: 'UUID' })

export type UUID = z.infer<typeof UUIDSchema>

export const UserSchema = z
  .object({
    email: z.email().exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name', examples: ["Jack O'Neill"] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'User object' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const ItemUsageSchema = z
  .object({
    action: ActionSchema.exactOptional(),
    client: ClientSchema.exactOptional(),
    item_uuid: UUIDSchema.exactOptional(),
    timestamp: DateTimeRFC3339Schema.exactOptional(),
    used_version: z.int().exactOptional(),
    user: UserSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    vault_uuid: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'A single item usage object' })
  .meta({ ref: 'ItemUsage' })

export type ItemUsage = z.infer<typeof ItemUsageSchema>

export const ItemUsageItemsSchema = z
  .intersection(
    z.object({ items: z.array(ItemUsageSchema).exactOptional() }),
    CursorCollectionSchema,
  )
  .meta({ description: 'An object wrapping cursor properties and a list of items usages' })
  .meta({ ref: 'ItemUsageItems' })

export type ItemUsageItems = z.infer<typeof ItemUsageItemsSchema>

export const ResetCursorSchema = z
  .object({
    end_time: DateTimeRFC3339Schema.exactOptional(),
    limit: z.number().min(1).max(1000).exactOptional(),
    start_time: DateTimeRFC3339Schema.exactOptional(),
  })
  .meta({ description: 'Reset cursor' })
  .meta({ ref: 'ResetCursor' })

export type ResetCursor = z.infer<typeof ResetCursorSchema>

export const SignInAttemptSchema = z
  .object({
    category: z
      .enum([
        'success',
        'credentials_failed',
        'mfa_failed',
        'modern_version_failed',
        'firewall_failed',
        'firewall_reported_success',
      ])
      .meta({ examples: ['firewall_failed'] })
      .exactOptional(),
    client: ClientSchema.exactOptional(),
    country: z
      .string()
      .meta({ description: 'Country ISO Code', examples: ['France'] })
      .exactOptional(),
    details: DetailsSchema.exactOptional(),
    session_uuid: UUIDSchema.exactOptional(),
    target_user: UserSchema.exactOptional(),
    timestamp: DateTimeRFC3339Schema.exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ examples: ['continent_blocked'] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'A single sign-in attempt object' })
  .meta({ ref: 'SignInAttempt' })

export type SignInAttempt = z.infer<typeof SignInAttemptSchema>

export const SignInAttemptItemsSchema = z
  .intersection(
    z.object({ items: z.array(SignInAttemptSchema).exactOptional() }),
    CursorCollectionSchema,
  )
  .meta({ description: 'An object wrapping cursor properties and a list of sign-in attempts' })
  .meta({ ref: 'SignInAttemptItems' })

export type SignInAttemptItems = z.infer<typeof SignInAttemptItemsSchema>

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
      schema: resolver(z.xor([CursorSchema, ResetCursorSchema])),
    },
  },
}
export const ItemUsagesRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }
export const SignInAttemptsRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }

export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Generic error',
}
export const IntrospectResponseResponse = {
  content: { 'application/json': { schema: resolver(IntrospectionSchema) } },
  description: 'Introspection object',
}
export const ItemUsagesResponseResponse = {
  content: { 'application/json': { schema: resolver(ItemUsageItemsSchema) } },
  description: 'Item usages response object',
}
export const SignInAttemptsResponseResponse = {
  content: { 'application/json': { schema: resolver(SignInAttemptItemsSchema) } },
  description: 'Sign-in attempts response object',
}
export const UnauthorizedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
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
