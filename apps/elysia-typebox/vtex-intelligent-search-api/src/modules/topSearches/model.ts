import { t, type UnwrapSchema } from 'elysia'

export const TopSearchesModel = {
  getTop_searchesQuery: t.Object({ locale: t.Optional(t.Union([t.String(), t.Null()])) }),
} as const

export type TopSearchesModel = {
  [k in keyof typeof TopSearchesModel]: UnwrapSchema<(typeof TopSearchesModel)[k]>
}
