import { t, type UnwrapSchema } from 'elysia'

export const RelatedSearchesModel = {
  getRelatedSearchesQuery: t.Object({ q: t.String({ examples: ['evergrande'] }) }),
  getRelatedSearchesHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type RelatedSearchesModel = {
  [k in keyof typeof RelatedSearchesModel]: UnwrapSchema<(typeof RelatedSearchesModel)[k]>
}
