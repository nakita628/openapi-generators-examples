import { t, type UnwrapSchema } from 'elysia'
import { RequestEntitySchema } from '../../components/schemas'

export const RequestsModel = {
  GetRequestsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    mine: t.Optional(t.Boolean()),
    path: t.Optional(t.String()),
  }),
  GetRequestsResponse200: t.Array(RequestEntitySchema),
  PostRequestsBody: t.Form({
    destination: t.String({ description: 'Destination filename (without extension) to request.' }),
    group_ids: t.Optional(
      t.String({
        description:
          'A list of group IDs to request the file from. If sent as a string, it should be comma-delimited.',
      }),
    ),
    path: t.String({ description: 'Folder path on which to request the file.' }),
    user_ids: t.Optional(
      t.String({
        description:
          'A list of user IDs to request the file from. If sent as a string, it should be comma-delimited.',
      }),
    ),
  }),
  GetRequestsFoldersPathParams: t.Object({ path: t.String() }),
  GetRequestsFoldersPathQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    mine: t.Optional(t.Boolean()),
  }),
  GetRequestsFoldersPathResponse200: t.Array(RequestEntitySchema),
  DeleteRequestsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type RequestsModel = {
  [k in keyof typeof RequestsModel]: UnwrapSchema<(typeof RequestsModel)[k]>
}
