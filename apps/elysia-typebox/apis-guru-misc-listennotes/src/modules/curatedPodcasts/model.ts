import { t, type UnwrapSchema } from 'elysia'

export const CuratedPodcastsModel = {
  getCuratedPodcastsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getCuratedPodcastsHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getCuratedPodcastByIdParams: t.Object({ id: t.String({ examples: ['SDFKduyJ47r'] }) }),
  getCuratedPodcastByIdHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type CuratedPodcastsModel = {
  [k in keyof typeof CuratedPodcastsModel]: UnwrapSchema<(typeof CuratedPodcastsModel)[k]>
}
