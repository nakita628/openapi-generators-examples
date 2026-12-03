import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ContactSchema = z
  .object({
    _id: z.string().exactOptional(),
    source: z
      .enum(['local', 'outlook'])
      .meta({
        description:
          '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
      })
      .exactOptional(),
    displayName: z.string().exactOptional(),
    givenName: z.string().exactOptional(),
    surname: z.string().exactOptional(),
    companyName: z.string().exactOptional(),
    officeLocation: z.string().exactOptional(),
    emails: z
      .array(
        z.object({
          address: z.string().exactOptional(),
          label: z
            .string()
            .meta({ description: 'Present on local contacts. Exchange imports may omit it.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    phones: z
      .array(
        z.object({
          raw: z.string().exactOptional(),
          e164: z
            .string()
            .meta({ description: 'E.164 form when `raw` includes a resolvable country code.' })
            .exactOptional(),
          label: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    categories: z.array(z.string()).exactOptional(),
    favorite: z.boolean().exactOptional(),
    syncProvider: z
      .enum(['ews', 'graph'])
      .meta({ description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.' })
      .exactOptional(),
    _updatedAt: z.string().exactOptional(),
  })
  .meta({
    description:
      'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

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
