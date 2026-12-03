import { t, type UnwrapSchema } from 'elysia'
import { QueryMembersRequestSchema } from '../../components/schemas'

export const MembersModel = {
  QueryMembersQuery: t.Object({ payload: t.Optional(QueryMembersRequestSchema) }),
} as const

export type MembersModel = {
  [k in keyof typeof MembersModel]: UnwrapSchema<(typeof MembersModel)[k]>
}
