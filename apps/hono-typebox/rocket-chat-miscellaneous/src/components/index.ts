import { Type, Codec, type Static } from 'typebox'

export const ContactSchema = Type.Object(
  {
    _id: Type.Optional(Type.String()),
    source: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('outlook')], {
        description:
          '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
      }),
    ),
    displayName: Type.Optional(Type.String()),
    givenName: Type.Optional(Type.String()),
    surname: Type.Optional(Type.String()),
    companyName: Type.Optional(Type.String()),
    officeLocation: Type.Optional(Type.String()),
    emails: Type.Optional(
      Type.Array(
        Type.Object({
          address: Type.Optional(Type.String()),
          label: Type.Optional(
            Type.String({
              description: 'Present on local contacts. Exchange imports may omit it.',
            }),
          ),
        }),
      ),
    ),
    phones: Type.Optional(
      Type.Array(
        Type.Object({
          raw: Type.Optional(Type.String()),
          e164: Type.Optional(
            Type.String({
              description: 'E.164 form when `raw` includes a resolvable country code.',
            }),
          ),
          label: Type.Optional(Type.String()),
        }),
      ),
    ),
    categories: Type.Optional(Type.Array(Type.String())),
    favorite: Type.Optional(Type.Boolean()),
    syncProvider: Type.Optional(
      Type.Union([Type.Literal('ews'), Type.Literal('graph')], {
        description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.',
      }),
    ),
    _updatedAt: Type.Optional(Type.String()),
  },
  {
    description:
      'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  },
)

export type Contact = Static<typeof ContactSchema>

export const OffsetParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const CountParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const SortParamsSchema = Type.Any()
export const AuthTokenParamsSchema = Type.String()
export const UserIdParamsSchema = Type.String()

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Type.Object({ success: Type.Optional(Type.Boolean()) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Type.Object({
        success: Type.Optional(Type.Boolean()),
        error: Type.Optional(Type.String()),
      }),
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
      schema: Type.Object({
        success: Type.Optional(Type.Boolean()),
        error: Type.Optional(Type.String()),
        errorType: Type.Optional(Type.String()),
      }),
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
