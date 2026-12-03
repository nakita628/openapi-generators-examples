import { t, type UnwrapSchema } from 'elysia'

export const BytesModel = {
  getBytesByNParams: t.Object({ n: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type BytesModel = { [k in keyof typeof BytesModel]: UnwrapSchema<(typeof BytesModel)[k]> }
