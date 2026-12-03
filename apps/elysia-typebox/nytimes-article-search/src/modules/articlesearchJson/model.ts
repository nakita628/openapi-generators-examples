import { t, type UnwrapSchema } from 'elysia'
import { DocSchema } from '../../components/schemas'

export const ArticlesearchJsonModel = {
  getArticlesearchJsonQuery: t.Object({
    q: t.Optional(t.String()),
    fq: t.Optional(t.String()),
    begin_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['newest', 'oldest'], { default: undefined })),
    fl: t.Optional(t.String()),
    hl: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 10, default: 0 })),
    facet_field: t.Optional(t.String()),
    facet_filter: t.Optional(t.Boolean({ default: false })),
  }),
  getArticlesearchJsonResponse200: t.Object({
    response: t.Optional(
      t.Object({
        docs: t.Optional(t.Array(DocSchema)),
        meta: t.Optional(
          t.Object({
            hits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
  }),
} as const

export type ArticlesearchJsonModel = {
  [k in keyof typeof ArticlesearchJsonModel]: UnwrapSchema<(typeof ArticlesearchJsonModel)[k]>
}
