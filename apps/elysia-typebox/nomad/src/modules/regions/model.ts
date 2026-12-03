import { t, type UnwrapSchema } from 'elysia'

export const RegionsModel = { GetRegionsResponse200: t.Array(t.String()) } as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
