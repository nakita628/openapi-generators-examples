import { t, type UnwrapSchema } from 'elysia'

export const GetClubModel = { postGet_clubBody: t.Object({}) } as const

export type GetClubModel = {
  [k in keyof typeof GetClubModel]: UnwrapSchema<(typeof GetClubModel)[k]>
}
