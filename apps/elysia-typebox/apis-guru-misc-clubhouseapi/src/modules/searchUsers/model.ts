import { t, type UnwrapSchema } from 'elysia'

export const SearchUsersModel = { postSearch_usersBody: t.Object({}) } as const

export type SearchUsersModel = {
  [k in keyof typeof SearchUsersModel]: UnwrapSchema<(typeof SearchUsersModel)[k]>
}
