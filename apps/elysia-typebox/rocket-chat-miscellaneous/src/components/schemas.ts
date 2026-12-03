import { t } from 'elysia'

export const ContactSchema = t.Object(
  {
    _id: t.Optional(t.String()),
    source: t.Optional(
      t.UnionEnum(['local', 'outlook'], {
        description:
          '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
        default: undefined,
      }),
    ),
    displayName: t.Optional(t.String()),
    givenName: t.Optional(t.String()),
    surname: t.Optional(t.String()),
    companyName: t.Optional(t.String()),
    officeLocation: t.Optional(t.String()),
    emails: t.Optional(
      t.Array(
        t.Object({
          address: t.Optional(t.String()),
          label: t.Optional(
            t.String({ description: 'Present on local contacts. Exchange imports may omit it.' }),
          ),
        }),
      ),
    ),
    phones: t.Optional(
      t.Array(
        t.Object({
          raw: t.Optional(t.String()),
          e164: t.Optional(
            t.String({ description: 'E.164 form when `raw` includes a resolvable country code.' }),
          ),
          label: t.Optional(t.String()),
        }),
      ),
    ),
    categories: t.Optional(t.Array(t.String())),
    favorite: t.Optional(t.Boolean()),
    syncProvider: t.Optional(
      t.UnionEnum(['ews', 'graph'], {
        description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.',
        default: undefined,
      }),
    ),
    _updatedAt: t.Optional(t.String()),
  },
  {
    description:
      'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  },
)
