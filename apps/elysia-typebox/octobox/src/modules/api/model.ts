import { t, type UnwrapSchema } from 'elysia'
import { PinnedSearchSchema } from '../../components/schemas'

export const ApiModel = {
  ArchiveNotificationsQuery: t.Object({ id: t.Optional(t.Array(t.String())) }),
  DeleteNotificationsQuery: t.Object({ id: t.Optional(t.Array(t.String())) }),
  ReturnNotificationsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 100 })),
    starred: t.Optional(t.Boolean()),
    archive: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
  }),
  ReturnNotificationBySubjectQuery: t.Object({ url: t.Optional(t.String()) }),
  MarkReadQuery: t.Object({ id: t.Optional(t.Array(t.String())) }),
  MuteNotificationsQuery: t.Object({ id: t.Optional(t.Array(t.String())) }),
  StarNotificationParams: t.Object({ id: t.String() }),
  SyncCheckResponse200: t.Object({}, { example: {} }),
  SyncingResponse200: t.Object(
    {
      error: t.Optional(
        t.Union([t.String({ description: 'Any error from the last sync job' }), t.Null()]),
      ),
    },
    { example: { error: null } },
  ),
  SyncingResponse423: t.Object({}, { example: {} }),
  ReturnUnreadCountResponse200: t.Object(
    {
      count: t.Optional(
        t.Number({ example: 1, description: 'The number of unread notifications.' }),
      ),
    },
    { title: 'Count' },
  ),
  ReturnPinnedSearchesResponse200: t.Array(PinnedSearchSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
