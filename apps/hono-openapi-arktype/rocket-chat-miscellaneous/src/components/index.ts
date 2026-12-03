import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ContactSchema = type({
  '_id?': 'string',
  'source?': type("'local' | 'outlook'").describe(
    '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
  ),
  'displayName?': 'string',
  'givenName?': 'string',
  'surname?': 'string',
  'companyName?': 'string',
  'officeLocation?': 'string',
  'emails?': type(
    type({
      'address?': 'string',
      'label?': type('string').describe('Present on local contacts. Exchange imports may omit it.'),
    }),
  ).array(),
  'phones?': type(
    type({
      'raw?': 'string',
      'e164?': type('string').describe('E.164 form when `raw` includes a resolvable country code.'),
      'label?': 'string',
    }),
  ).array(),
  'categories?': 'string[]',
  'favorite?': 'boolean',
  'syncProvider?': type("'ews' | 'graph'").describe(
    'Set on Outlook-synced contacts. Either `ews` or `graph`.',
  ),
  '_updatedAt?': 'string',
})
  .describe(
    'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  )
  .configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const OffsetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CountParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SortParamsSchema = resolver(type('unknown'))
export const AuthTokenParamsSchema = resolver(type('string'))
export const UserIdParamsSchema = resolver(type('string'))

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(type({ 'success?': 'boolean' })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: resolver(type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' })),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}
