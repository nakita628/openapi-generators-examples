import { t, type UnwrapSchema } from 'elysia'
import { EventSchema } from '../../components/schemas'

export const QueryJsonModel = {
  getQueryJsonQuery: t.Object({
    name: t.Optional(t.String()),
    latitude: t.Optional(t.String()),
    longitude: t.Optional(t.String()),
    elevation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sw: t.Optional(t.String()),
    query: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    date_range: t.Optional(t.String()),
    facets: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getQueryJsonResponse200: t.Object({ results: t.Optional(t.Array(EventSchema)) }),
} as const

export type QueryJsonModel = {
  [k in keyof typeof QueryJsonModel]: UnwrapSchema<(typeof QueryJsonModel)[k]>
}
