import { t, type UnwrapSchema } from 'elysia'

export const GetregionsModel = {
  getRegions_getRegions_getQuery: t.Object({ jwt: t.String({ title: 'Jwt' }) }),
} as const

export type GetregionsModel = {
  [k in keyof typeof GetregionsModel]: UnwrapSchema<(typeof GetregionsModel)[k]>
}
