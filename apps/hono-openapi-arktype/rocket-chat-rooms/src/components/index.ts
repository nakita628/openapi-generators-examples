import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AttachmentSchema = type({
  'ts?': 'string',
  'title?': 'string',
  'title_link?': 'string',
  'title_link_download?': 'boolean',
  'image_dimensions?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
  'image_preview?': 'string',
  'image_url?': 'string',
  'image_type?': 'string',
  'image_size?': 'number.integer',
  'type?': 'string',
  'description?': 'string',
}).configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const SubscriptionSchema = type({
  '_id?': 'string',
  'open?': 'boolean',
  'alert?': 'boolean',
  'unread?': 'number.integer',
  'userMentions?': 'number.integer',
  'groupMentions?': 'number.integer',
  'ts?': 'string',
  'rid?': 'string',
  'name?': 'string',
  'fname?': 'string | null',
  't?': 'string',
  'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
  '_updatedAt?': 'string',
  'ls?': 'string',
  'E2EKey?': 'string',
  'draft?': type('string').describe('The unfinished message draft for the room.'),
  'threadDrafts?': type({ '[string]': 'string' }).describe(
    "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
  ),
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const XmppFederationSchema = type({
  'version?': type('number.integer').describe('The version of the XMPP federation data.'),
  'role?': type('string').describe(
    "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
  ),
  'muc?': type('string').describe(
    "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
  ),
  'origin?': type('string').describe('The XMPP domain of the server that hosts the room.'),
})
  .describe(
    'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
  )
  .configure({ ref: 'XmppFederation' })

export type XmppFederation = typeof XmppFederationSchema.infer

export const OptionalRoomIdParamsSchema = resolver(type('string'))
export const OptionalRoomNameParamsSchema = resolver(type('string'))
export const RoomIdParamsSchema = resolver(type('string'))
export const OptionalTeamIdParamsSchema = resolver(type('string'))
export const OptionalTeamNameParamsSchema = resolver(type('string'))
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
export const FilterNameParamsSchema = resolver(type('string'))
export const FilterTypeGroupParamsSchema = resolver(type('string'))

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
