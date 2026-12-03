import { t, type UnwrapSchema } from 'elysia'

export const FreezeAccountModel = {
  freezeUserAccountParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type FreezeAccountModel = {
  [k in keyof typeof FreezeAccountModel]: UnwrapSchema<(typeof FreezeAccountModel)[k]>
}
