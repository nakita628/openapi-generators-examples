import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema } from '../../components/schemas'

export const ContentJsonModel = {
  getContentJsonQuery: t.Object({ url: t.String() }),
  getContentJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(t.Array(ArticleSchema)),
    status: t.Optional(t.String()),
  }),
} as const

export type ContentJsonModel = {
  [k in keyof typeof ContentJsonModel]: UnwrapSchema<(typeof ContentJsonModel)[k]>
}
