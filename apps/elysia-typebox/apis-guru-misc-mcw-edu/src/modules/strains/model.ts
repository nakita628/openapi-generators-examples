import { t, type UnwrapSchema } from 'elysia'

export const StrainsModel = {
  getStrainsByPositionUsingGETParams: t.Object({
    rgdId: t.String(),
    start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getStrainByRgdIdUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type StrainsModel = {
  [k in keyof typeof StrainsModel]: UnwrapSchema<(typeof StrainsModel)[k]>
}
