import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MarkTypeSchema, MarkedEpisodeSchema } from '../components'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    sValidator(
      'json',
      z.array(
        z.object({
          episode_id: z.int().meta({ description: 'The TVmaze episode ID' }).exactOptional(),
          marked_at: z
            .int()
            .meta({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            })
            .exactOptional(),
          type: MarkTypeSchema.exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scrobble/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', MarkedEpisodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/shows',
    sValidator(
      'query',
      z.object({
        tvmaze_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        thetvdb_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        imdb_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          airdate: z.iso.date().meta({ description: 'The episode airdate' }).exactOptional(),
          episode: z.int().meta({ description: 'The episode number' }).exactOptional(),
          marked_at: z
            .int()
            .meta({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            })
            .exactOptional(),
          season: z.int().meta({ description: 'The season number' }).exactOptional(),
          type: MarkTypeSchema.exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrobble/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ embed: z.literal('episode').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
