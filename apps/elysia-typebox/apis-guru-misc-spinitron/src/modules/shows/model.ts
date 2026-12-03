import { t, type UnwrapSchema } from 'elysia'
import { BaseIndexResponseSchema, ShowSchema } from '../../components/schemas'

export const ShowsModel = {
  getShowsQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
  getShowsResponse200: t.Intersect([
    BaseIndexResponseSchema,
    t.Object({ items: t.Optional(t.Array(ShowSchema)) }),
  ]),
  getShowsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getShowsByIdQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
} as const

export type ShowsModel = { [k in keyof typeof ShowsModel]: UnwrapSchema<(typeof ShowsModel)[k]> }
