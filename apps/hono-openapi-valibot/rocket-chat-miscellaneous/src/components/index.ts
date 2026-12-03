import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _id: v.string(),
        source: v.pipe(
          v.picklist(['local', 'outlook']),
          v.description(
            '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
          ),
        ),
        displayName: v.string(),
        givenName: v.string(),
        surname: v.string(),
        companyName: v.string(),
        officeLocation: v.string(),
        emails: v.array(
          v.partial(
            v.object({
              address: v.string(),
              label: v.pipe(
                v.string(),
                v.description('Present on local contacts. Exchange imports may omit it.'),
              ),
            }),
          ),
        ),
        phones: v.array(
          v.partial(
            v.object({
              raw: v.string(),
              e164: v.pipe(
                v.string(),
                v.description('E.164 form when `raw` includes a resolvable country code.'),
              ),
              label: v.string(),
            }),
          ),
        ),
        categories: v.array(v.string()),
        favorite: v.boolean(),
        syncProvider: v.pipe(
          v.picklist(['ews', 'graph']),
          v.description('Set on Outlook-synced contacts. Either `ews` or `graph`.'),
        ),
        _updatedAt: v.string(),
      }),
    ),
    v.description(
      'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
    ),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const CountParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const SortParamsSchema = resolver(v.any())
export const AuthTokenParamsSchema = resolver(v.string())
export const UserIdParamsSchema = resolver(v.string())

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ success: v.boolean() }))),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ success: v.boolean(), error: v.string() }))),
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
        v.partial(v.object({ success: v.boolean(), error: v.string(), errorType: v.string() })),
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
