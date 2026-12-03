import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema } from '../../components/schemas'

export const RotoballerarticlesModel = {
  RotoballerArticlesParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  RotoballerArticlesResponse200: t.Array(ArticleSchema),
} as const

export type RotoballerarticlesModel = {
  [k in keyof typeof RotoballerarticlesModel]: UnwrapSchema<(typeof RotoballerarticlesModel)[k]>
}
