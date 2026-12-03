import { t, type UnwrapSchema } from 'elysia'
import { PermissionEntitySchema } from '../../components/schemas'

export const PermissionsModel = {
  GetPermissionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    path: t.Optional(t.String()),
    group_id: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
    include_groups: t.Optional(t.Boolean()),
  }),
  GetPermissionsResponse200: t.Array(PermissionEntitySchema),
  PostPermissionsBody: t.Form({
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Group ID',
      }),
    ),
    path: t.Optional(t.String({ description: 'Folder path' })),
    permission: t.Optional(
      t.String({
        description:
          ' Permission type.  Can be `admin`, `full`, `readonly`, `writeonly`, `list`, or `history`',
      }),
    ),
    recursive: t.Optional(t.BooleanString({ description: 'Apply to subfolders recursively?' })),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'User ID.  Provide `username` or `user_id`',
      }),
    ),
    username: t.Optional(
      t.String({ description: 'User username.  Provide `username` or `user_id`' }),
    ),
  }),
  DeletePermissionsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type PermissionsModel = {
  [k in keyof typeof PermissionsModel]: UnwrapSchema<(typeof PermissionsModel)[k]>
}
