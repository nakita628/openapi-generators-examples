import { t, type UnwrapSchema } from 'elysia'
import { MarkTypeSchema, MarkedEpisodeSchema } from '../../components/schemas'

export const ScrobbleModel = {
  postScrobbleEpisodesBody: t.Array(
    t.Object({
      episode_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The TVmaze episode ID' }),
      ),
      marked_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        }),
      ),
      type: t.Optional(MarkTypeSchema),
    }),
  ),
  putScrobbleEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postScrobbleShowsQuery: t.Object({
    tvmaze_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    thetvdb_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    imdb_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postScrobbleShowsBody: t.Array(
    t.Object({
      airdate: t.Optional(t.Date({ description: 'The episode airdate' })),
      episode: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The episode number' }),
      ),
      marked_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        }),
      ),
      season: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The season number' }),
      ),
      type: t.Optional(MarkTypeSchema),
    }),
  ),
  getScrobbleShowsByShow_idParams: t.Object({ show_id: t.Integer({ maximum: 9007199254740991 }) }),
  getScrobbleShowsByShow_idQuery: t.Object({ embed: t.Optional(t.Literal('episode')) }),
  getScrobbleShowsByShow_idResponse200: t.Array(MarkedEpisodeSchema),
} as const

export type ScrobbleModel = {
  [k in keyof typeof ScrobbleModel]: UnwrapSchema<(typeof ScrobbleModel)[k]>
}
