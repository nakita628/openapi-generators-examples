import { t, type UnwrapSchema } from 'elysia'

export const SearchClubsModel = { postSearch_clubsBody: t.Object({}) } as const

export type SearchClubsModel = {
  [k in keyof typeof SearchClubsModel]: UnwrapSchema<(typeof SearchClubsModel)[k]>
}
