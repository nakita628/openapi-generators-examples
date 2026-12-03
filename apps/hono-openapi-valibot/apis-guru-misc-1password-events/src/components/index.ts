import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ActionSchema = v.pipe(v.any(), v.metadata({ ref: 'Action' }))

export type Action = v.InferOutput<typeof ActionSchema>

export const ClientSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        app_name: v.pipe(v.string(), v.metadata({ examples: ['1Password Extension'] })),
        app_version: v.pipe(v.string(), v.metadata({ examples: ['20127'] })),
        ip_address: v.pipe(v.string(), v.metadata({ examples: ['13.227.95.22'] })),
        os_name: v.pipe(v.string(), v.metadata({ examples: ['MacOSX'] })),
        os_version: v.pipe(v.string(), v.metadata({ examples: ['10.15.6'] })),
        platform_name: v.pipe(v.string(), v.metadata({ examples: ['Chrome'] })),
        platform_version: v.pipe(
          v.string(),
          v.description(
            "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
          ),
        ),
      }),
    ),
    v.description('Metadata gathered about the client'),
  ),
  v.metadata({ ref: 'Client' }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const CursorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cursor: v.pipe(
          v.string(),
          v.description(
            'Cursor to fetch more data if available or continue the polling process if required',
          ),
          v.metadata({ examples: ['aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK'] }),
        ),
      }),
    ),
    v.description('Cursor'),
  ),
  v.metadata({ ref: 'Cursor' }),
)

export type Cursor = v.InferOutput<typeof CursorSchema>

export const CursorCollectionSchema = v.pipe(
  v.pipe(
    v.intersect([
      CursorSchema,
      v.partial(
        v.object({
          has_more: v.pipe(
            v.boolean(),
            v.description(
              'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
            ),
          ),
        }),
      ),
    ]),
    v.description('Common cursor properties for collection responses'),
  ),
  v.metadata({ ref: 'CursorCollection' }),
)

export type CursorCollection = v.InferOutput<typeof CursorCollectionSchema>

export const DateTimeRFC3339Schema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-06-11T16:32:50-03:00'] }),
  ),
  v.metadata({ ref: 'DateTimeRFC3339' }),
)

export type DateTimeRFC3339 = v.InferOutput<typeof DateTimeRFC3339Schema>

export const DetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        value: v.pipe(
          v.string(),
          v.description(
            'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
          ),
          v.metadata({ examples: ['Europe'] }),
        ),
      }),
    ),
    v.description('Additional information about the sign-in attempt'),
  ),
  v.metadata({ ref: 'Details' }),
)

export type Details = v.InferOutput<typeof DetailsSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      Error: v.partial(
        v.object({ Message: v.pipe(v.string(), v.description('The error message.')) }),
      ),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const IntrospectionSchema = v.pipe(
  v.partial(
    v.object({
      Features: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['itemusages', 'signinattempts']] }),
      ),
      IssuedAt: DateTimeRFC3339Schema,
      UUID: v.string(),
    }),
  ),
  v.metadata({ ref: 'Introspection' }),
)

export type Introspection = v.InferOutput<typeof IntrospectionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['56YE2TYN2VFYRLNSHKPW5NVT5E'] })),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        name: v.pipe(
          v.string(),
          v.description('Full name'),
          v.metadata({ examples: ["Jack O'Neill"] }),
        ),
        uuid: UUIDSchema,
      }),
    ),
    v.description('User object'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ItemUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: ActionSchema,
        client: ClientSchema,
        item_uuid: UUIDSchema,
        timestamp: DateTimeRFC3339Schema,
        used_version: v.pipe(v.number(), v.integer()),
        user: UserSchema,
        uuid: UUIDSchema,
        vault_uuid: UUIDSchema,
      }),
    ),
    v.description('A single item usage object'),
  ),
  v.metadata({ ref: 'ItemUsage' }),
)

export type ItemUsage = v.InferOutput<typeof ItemUsageSchema>

export const ItemUsageItemsSchema = v.pipe(
  v.pipe(
    v.intersect([v.partial(v.object({ items: v.array(ItemUsageSchema) })), CursorCollectionSchema]),
    v.description('An object wrapping cursor properties and a list of items usages'),
  ),
  v.metadata({ ref: 'ItemUsageItems' }),
)

export type ItemUsageItems = v.InferOutput<typeof ItemUsageItemsSchema>

export const ResetCursorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end_time: DateTimeRFC3339Schema,
        limit: v.pipe(v.number(), v.minValue(1), v.maxValue(1000)),
        start_time: DateTimeRFC3339Schema,
      }),
    ),
    v.description('Reset cursor'),
  ),
  v.metadata({ ref: 'ResetCursor' }),
)

export type ResetCursor = v.InferOutput<typeof ResetCursorSchema>

export const SignInAttemptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.picklist([
            'success',
            'credentials_failed',
            'mfa_failed',
            'modern_version_failed',
            'firewall_failed',
            'firewall_reported_success',
          ]),
          v.metadata({ examples: ['firewall_failed'] }),
        ),
        client: ClientSchema,
        country: v.pipe(
          v.string(),
          v.description('Country ISO Code'),
          v.metadata({ examples: ['France'] }),
        ),
        details: DetailsSchema,
        session_uuid: UUIDSchema,
        target_user: UserSchema,
        timestamp: DateTimeRFC3339Schema,
        type: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['continent_blocked'] }),
        ),
        uuid: UUIDSchema,
      }),
    ),
    v.description('A single sign-in attempt object'),
  ),
  v.metadata({ ref: 'SignInAttempt' }),
)

export type SignInAttempt = v.InferOutput<typeof SignInAttemptSchema>

export const SignInAttemptItemsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(v.object({ items: v.array(SignInAttemptSchema) })),
      CursorCollectionSchema,
    ]),
    v.description('An object wrapping cursor properties and a list of sign-in attempts'),
  ),
  v.metadata({ ref: 'SignInAttemptItems' }),
)

export type SignInAttemptItems = v.InferOutput<typeof SignInAttemptItemsSchema>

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
      schema: resolver(v.union([CursorSchema, ResetCursorSchema])),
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
