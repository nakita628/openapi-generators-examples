import { t, type UnwrapSchema } from 'elysia'

export const TrendingSearchesModel = {
  getTrendingSearchesHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type TrendingSearchesModel = {
  [k in keyof typeof TrendingSearchesModel]: UnwrapSchema<(typeof TrendingSearchesModel)[k]>
}
