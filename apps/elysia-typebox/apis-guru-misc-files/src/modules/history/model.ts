import { t, type UnwrapSchema } from 'elysia'
import { ActionEntitySchema } from '../../components/schemas'

export const HistoryModel = {
  HistoryListQuery: t.Object({
    start_at: t.Optional(t.Date()),
    end_at: t.Optional(t.Date()),
    display: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  HistoryListResponse200: t.Array(ActionEntitySchema),
  HistoryListForFileParams: t.Object({ path: t.String() }),
  HistoryListForFileQuery: t.Object({
    start_at: t.Optional(t.Date()),
    end_at: t.Optional(t.Date()),
    display: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  HistoryListForFileResponse200: t.Array(ActionEntitySchema),
  HistoryListForFolderParams: t.Object({ path: t.String() }),
  HistoryListForFolderQuery: t.Object({
    start_at: t.Optional(t.Date()),
    end_at: t.Optional(t.Date()),
    display: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  HistoryListForFolderResponse200: t.Array(ActionEntitySchema),
  HistoryListLoginsQuery: t.Object({
    start_at: t.Optional(t.Date()),
    end_at: t.Optional(t.Date()),
    display: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  HistoryListLoginsResponse200: t.Array(ActionEntitySchema),
  HistoryListForUserParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  HistoryListForUserQuery: t.Object({
    start_at: t.Optional(t.Date()),
    end_at: t.Optional(t.Date()),
    display: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
  }),
  HistoryListForUserResponse200: t.Array(ActionEntitySchema),
} as const

export type HistoryModel = {
  [k in keyof typeof HistoryModel]: UnwrapSchema<(typeof HistoryModel)[k]>
}
