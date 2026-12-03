import { t, type UnwrapSchema } from 'elysia'
import { QueryBannedUsersRequestSchema } from '../../components/schemas'

export const QueryBannedUsersModel = {
  QueryBannedUsersQuery: t.Object({ payload: t.Optional(QueryBannedUsersRequestSchema) }),
} as const

export type QueryBannedUsersModel = {
  [k in keyof typeof QueryBannedUsersModel]: UnwrapSchema<(typeof QueryBannedUsersModel)[k]>
}
