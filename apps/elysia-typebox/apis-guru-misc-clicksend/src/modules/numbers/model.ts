import { t, type UnwrapSchema } from 'elysia'

export const NumbersModel = {
  BuyDedicatedNumberParams: t.Object({ dedicated_number: t.String() }),
} as const

export type NumbersModel = {
  [k in keyof typeof NumbersModel]: UnwrapSchema<(typeof NumbersModel)[k]>
}
