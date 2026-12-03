import { t, type UnwrapSchema } from 'elysia'

export const MakeProofreaderModel = {
  makeUserProofreaderParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type MakeProofreaderModel = {
  [k in keyof typeof MakeProofreaderModel]: UnwrapSchema<(typeof MakeProofreaderModel)[k]>
}
