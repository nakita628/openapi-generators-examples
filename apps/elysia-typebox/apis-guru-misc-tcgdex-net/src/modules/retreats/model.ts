import { t, type UnwrapSchema } from 'elysia'

export const RetreatsModel = {
  getRetreatsResponse200: t.Array(t.String()),
  getRetreatsByRetreatParams: t.Object({ retreat: t.String() }),
} as const

export type RetreatsModel = {
  [k in keyof typeof RetreatsModel]: UnwrapSchema<(typeof RetreatsModel)[k]>
}
