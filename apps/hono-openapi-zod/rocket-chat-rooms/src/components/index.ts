import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AttachmentSchema = z
  .object({
    ts: z
      .string()
      .meta({ examples: ['1970-01-01T00:00:00.000Z'] })
      .exactOptional(),
    title: z.string().exactOptional(),
    title_link: z.string().exactOptional(),
    title_link_download: z.boolean().exactOptional(),
    image_dimensions: z
      .object({
        width: z
          .int()
          .meta({ examples: [444] })
          .exactOptional(),
        height: z
          .int()
          .meta({ examples: [360] })
          .exactOptional(),
      })
      .exactOptional(),
    image_preview: z
      .string()
      .meta({ examples: ['/9j/2wBDAAYEBQ...'] })
      .exactOptional(),
    image_url: z
      .string()
      .meta({ examples: ['/file-upload/PNTaE9SBQasdpAwk2/img_1.jpg'] })
      .exactOptional(),
    image_type: z
      .string()
      .meta({ examples: ['image/jpeg'] })
      .exactOptional(),
    image_size: z
      .int()
      .meta({ examples: [26674] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['file'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const SubscriptionSchema = z
  .object({
    _id: z.string().exactOptional(),
    open: z.boolean().exactOptional(),
    alert: z.boolean().exactOptional(),
    unread: z.int().exactOptional(),
    userMentions: z.int().exactOptional(),
    groupMentions: z.int().exactOptional(),
    ts: z.string().exactOptional(),
    rid: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fname: z.string().nullable().exactOptional(),
    t: z.string().exactOptional(),
    u: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
      })
      .exactOptional(),
    _updatedAt: z.string().exactOptional(),
    ls: z.string().exactOptional(),
    E2EKey: z.string().exactOptional(),
    draft: z
      .string()
      .meta({ description: 'The unfinished message draft for the room.' })
      .exactOptional(),
    threadDrafts: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const XmppFederationSchema = z
  .object({
    version: z
      .int()
      .meta({ description: 'The version of the XMPP federation data.', examples: [1] })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
        examples: ['host-muc'],
      })
      .exactOptional(),
    muc: z
      .string()
      .meta({
        description:
          "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
        examples: ['xmpp-public@conference.chat.example.com'],
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description: 'The XMPP domain of the server that hosts the room.',
        examples: ['chat.example.com'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
  })
  .meta({ ref: 'XmppFederation' })

export type XmppFederation = z.infer<typeof XmppFederationSchema>

export const OptionalRoomIdParamsSchema = resolver(z.string())
export const OptionalRoomNameParamsSchema = resolver(z.string())
export const RoomIdParamsSchema = resolver(z.string())
export const OptionalTeamIdParamsSchema = resolver(z.string())
export const OptionalTeamNameParamsSchema = resolver(z.string())
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const CountParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const SortParamsSchema = resolver(z.any())
export const AuthTokenParamsSchema = resolver(z.string())
export const UserIdParamsSchema = resolver(z.string())
export const FilterNameParamsSchema = resolver(z.string())
export const FilterTypeGroupParamsSchema = resolver(z.string())

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(z.object({ success: z.boolean().exactOptional() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
      ),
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
      schema: resolver(
        z.object({
          success: z.boolean().exactOptional(),
          error: z.string().exactOptional(),
          errorType: z.string().exactOptional(),
        }),
      ),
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
