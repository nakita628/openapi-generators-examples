import { t, type UnwrapSchema } from 'elysia'
import { UserRecordSchema } from '../../components/schemas'

export const UsersModel = { getUsersResponse200: t.Array(UserRecordSchema) } as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
