import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const RotoballerpremiumnewsbydateModel = {
  PremiumNewsByDateParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
  }),
  PremiumNewsByDateResponse200: t.Array(NewsSchema),
} as const

export type RotoballerpremiumnewsbydateModel = {
  [k in keyof typeof RotoballerpremiumnewsbydateModel]: UnwrapSchema<
    (typeof RotoballerpremiumnewsbydateModel)[k]
  >
}
