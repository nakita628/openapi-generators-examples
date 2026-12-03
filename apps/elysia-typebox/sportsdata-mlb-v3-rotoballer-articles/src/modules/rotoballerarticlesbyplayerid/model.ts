import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema } from '../../components/schemas'

export const RotoballerarticlesbyplayeridModel = {
  RotoballerArticlesByPlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    playerid: t.String(),
  }),
  RotoballerArticlesByPlayerResponse200: t.Array(ArticleSchema),
} as const

export type RotoballerarticlesbyplayeridModel = {
  [k in keyof typeof RotoballerarticlesbyplayeridModel]: UnwrapSchema<
    (typeof RotoballerarticlesbyplayeridModel)[k]
  >
}
