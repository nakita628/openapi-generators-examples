import { t, type UnwrapSchema } from 'elysia'

export const EarningsModel = {
  getUserEarningsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type EarningsModel = {
  [k in keyof typeof EarningsModel]: UnwrapSchema<(typeof EarningsModel)[k]>
}
