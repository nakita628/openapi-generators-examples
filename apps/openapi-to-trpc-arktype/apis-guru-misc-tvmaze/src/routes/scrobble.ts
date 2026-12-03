import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BulkResponseSchema,
  EpisodeSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
} from '../components'

const t = initTRPC.create()

export const scrobbleRouter = t.router({
  postScrobbleEpisodes: t.procedure
    .input(
      type(
        type({
          'episode_id?': type('number.integer').describe('The TVmaze episode ID'),
          'marked_at?': type('number.integer').describe(
            'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          ),
          'type?': MarkTypeSchema,
        }),
      ).array(),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScrobbleEpisodesEpisodeId: t.procedure
    .input(
      type({
        episode_id: 'number.integer',
        '_embedded?': type({ 'episode?': EpisodeSchema }),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'type?': MarkTypeSchema,
      }),
    )
    .output(MarkedEpisodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleShows: t.procedure
    .input(
      type({
        'tvmaze_id?': 'number.integer',
        'thetvdb_id?': 'number.integer',
        'imdb_id?': 'number.integer',
        body: type(
          type({
            'airdate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The episode airdate'),
            'episode?': type('number.integer').describe('The episode number'),
            'marked_at?': type('number.integer').describe(
              'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            ),
            'season?': type('number.integer').describe('The season number'),
            'type?': MarkTypeSchema,
          }),
        ).array(),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrobbleShowsShowId: t.procedure
    .input(type({ show_id: 'number.integer', 'embed?': "'episode'" }))
    .output(type(MarkedEpisodeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
