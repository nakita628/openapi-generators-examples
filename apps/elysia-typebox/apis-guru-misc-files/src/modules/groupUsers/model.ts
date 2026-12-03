import { t, type UnwrapSchema } from 'elysia'
import { GroupUserEntitySchema } from '../../components/schemas'

export const GroupUsersModel = {
  GetGroupUsersQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    group_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetGroupUsersResponse200: t.Array(GroupUserEntitySchema),
  PostGroupUsersBody: t.Form({
    admin: t.Optional(t.BooleanString({ description: 'Is the user a group administrator?' })),
    group_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Group ID to add user to.',
    }),
    user_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'User ID to add to group.',
    }),
  }),
  DeleteGroupUsersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteGroupUsersIdQuery: t.Object({
    group_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchGroupUsersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchGroupUsersIdBody: t.Form({
    admin: t.Optional(t.BooleanString({ description: 'Is the user a group administrator?' })),
    group_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Group ID to add user to.',
    }),
    user_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'User ID to add to group.',
    }),
  }),
} as const

export type GroupUsersModel = {
  [k in keyof typeof GroupUsersModel]: UnwrapSchema<(typeof GroupUsersModel)[k]>
}
