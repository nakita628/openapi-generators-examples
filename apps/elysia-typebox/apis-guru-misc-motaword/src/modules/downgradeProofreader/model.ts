import { t, type UnwrapSchema } from 'elysia'

export const DowngradeProofreaderModel = {
  downgradeUserProofreaderParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type DowngradeProofreaderModel = {
  [k in keyof typeof DowngradeProofreaderModel]: UnwrapSchema<(typeof DowngradeProofreaderModel)[k]>
}
