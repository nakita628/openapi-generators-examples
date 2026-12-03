import { t, type UnwrapSchema } from 'elysia'

export const QtlsModel = {
  getMappedQTLByPositionUsingGETParams: t.Object({
    chr: t.String(),
    start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getQtlListByPositionUsingGETParams: t.Object({
    rgdId: t.String(),
    start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getQTLByRgdIdUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type QtlsModel = { [k in keyof typeof QtlsModel]: UnwrapSchema<(typeof QtlsModel)[k]> }
