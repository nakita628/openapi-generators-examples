import { t, type UnwrapSchema } from 'elysia'

export const CabwiseModel = {
  Cabwise_GetQuery: t.Object({
    lat: t.Number({ format: 'double' }),
    lon: t.Number({ format: 'double' }),
    optype: t.Optional(t.String()),
    wc: t.Optional(t.String()),
    radius: t.Optional(t.Number({ format: 'double' })),
    name: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    legacyFormat: t.Optional(t.Boolean()),
    forceXml: t.Optional(t.Boolean()),
    twentyFourSevenOnly: t.Optional(t.Boolean()),
  }),
} as const

export type CabwiseModel = {
  [k in keyof typeof CabwiseModel]: UnwrapSchema<(typeof CabwiseModel)[k]>
}
