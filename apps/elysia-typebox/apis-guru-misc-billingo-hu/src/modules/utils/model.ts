import { t, type UnwrapSchema } from 'elysia'

export const UtilsModel = {
  GetIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type UtilsModel = { [k in keyof typeof UtilsModel]: UnwrapSchema<(typeof UtilsModel)[k]> }
