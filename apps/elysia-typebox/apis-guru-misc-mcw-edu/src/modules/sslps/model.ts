import { t, type UnwrapSchema } from 'elysia'

export const SslpsModel = {
  getMappedSSLPByPositionUsingGETParams: t.Object({
    chr: t.String(),
    start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    stop: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type SslpsModel = { [k in keyof typeof SslpsModel]: UnwrapSchema<(typeof SslpsModel)[k]> }
