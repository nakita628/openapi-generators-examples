import { t, type UnwrapSchema } from 'elysia'

export const EpisodesModel = {
  getEpisodesInBatchHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getEpisodesInBatchBody: t.Object({
    ids: t.String({
      examples: ['c577d55b2b2b483c969fae3ceb58e362,0f34a9099579490993eec9e8c8cebb82'],
      description: 'Comma-separated list of episode ids.',
    }),
  }),
  getEpisodeByIdParams: t.Object({
    id: t.String({ examples: ['6b6d65930c5a4f71b254465871fed370'] }),
  }),
  getEpisodeByIdQuery: t.Object({
    show_transcript: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [1], default: 0 }),
    ),
  }),
  getEpisodeByIdHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getEpisodeRecommendationsParams: t.Object({ id: t.String() }),
  getEpisodeRecommendationsQuery: t.Object({
    safe_mode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [0], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getEpisodeRecommendationsHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type EpisodesModel = {
  [k in keyof typeof EpisodesModel]: UnwrapSchema<(typeof EpisodesModel)[k]>
}
