import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema } from '../../components/schemas'

export const RotoballerarticlesbydateModel = {
  RotoballerArticlesByDateParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  RotoballerArticlesByDateResponse200: t.Array(ArticleSchema),
} as const

export type RotoballerarticlesbydateModel = {
  [k in keyof typeof RotoballerarticlesbydateModel]: UnwrapSchema<
    (typeof RotoballerarticlesbydateModel)[k]
  >
}
