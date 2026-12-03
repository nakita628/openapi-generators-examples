import { t, type UnwrapSchema } from 'elysia'

export const UnfreezeAccountModel = {
  unfreezeUserAccountParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type UnfreezeAccountModel = {
  [k in keyof typeof UnfreezeAccountModel]: UnwrapSchema<(typeof UnfreezeAccountModel)[k]>
}
