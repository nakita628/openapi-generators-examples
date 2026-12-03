import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const RotoballerpremiumnewsModel = {
  PremiumNewsParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  PremiumNewsResponse200: t.Array(NewsSchema),
} as const

export type RotoballerpremiumnewsModel = {
  [k in keyof typeof RotoballerpremiumnewsModel]: UnwrapSchema<
    (typeof RotoballerpremiumnewsModel)[k]
  >
}
