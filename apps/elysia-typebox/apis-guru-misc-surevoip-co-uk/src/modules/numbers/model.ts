import { t, type UnwrapSchema } from 'elysia'

export const NumbersModel = {
  getNumbersAreacodesResponse200: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    name: t.String(),
  }),
} as const

export type NumbersModel = {
  [k in keyof typeof NumbersModel]: UnwrapSchema<(typeof NumbersModel)[k]>
}
