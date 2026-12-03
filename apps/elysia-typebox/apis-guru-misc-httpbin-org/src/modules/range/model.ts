import { t, type UnwrapSchema } from 'elysia'

export const RangeModel = {
  getRangeByNumbytesParams: t.Object({ numbytes: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type RangeModel = { [k in keyof typeof RangeModel]: UnwrapSchema<(typeof RangeModel)[k]> }
