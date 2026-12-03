import { t, type UnwrapSchema } from 'elysia'
import { UserRequestEntitySchema } from '../../components/schemas'

export const UserRequestsModel = {
  GetUserRequestsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetUserRequestsResponse200: t.Array(UserRequestEntitySchema),
  PostUserRequestsBody: t.Form({
    details: t.String({ description: 'Details of the user request' }),
    email: t.String({ description: 'Email of user requested' }),
    name: t.String({ description: 'Name of user requested' }),
  }),
  GetUserRequestsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteUserRequestsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type UserRequestsModel = {
  [k in keyof typeof UserRequestsModel]: UnwrapSchema<(typeof UserRequestsModel)[k]>
}
