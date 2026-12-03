import { t, type UnwrapSchema } from 'elysia'

export const ClickstreamModel = {
  ClickStream_GetQuery: t.Object({
    group: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    datapoint: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    conversion: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    filter: t.Optional(
      t.UnionEnum(['', 'spiders', 'uniques', 'nonuniques', 'conversions'], { default: undefined }),
    ),
  }),
} as const

export type ClickstreamModel = {
  [k in keyof typeof ClickstreamModel]: UnwrapSchema<(typeof ClickstreamModel)[k]>
}
