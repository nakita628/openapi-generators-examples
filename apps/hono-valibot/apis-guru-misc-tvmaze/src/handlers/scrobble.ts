import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MarkTypeSchema, MarkedEpisodeSchema } from '../components'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    sValidator(
      'json',
      v.array(
        v.partial(
          v.object({
            episode_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The TVmaze episode ID'),
            ),
            marked_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              ),
            ),
            type: MarkTypeSchema,
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scrobble/episodes/:episode_id',
    sValidator(
      'param',
      v.object({
        episode_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.partial(
        v.object({
          tvmaze_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          thetvdb_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          imdb_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.array(
        v.partial(
          v.object({
            airdate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('The episode airdate'),
            ),
            episode: v.pipe(v.pipe(v.number(), v.integer()), v.description('The episode number')),
            marked_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              ),
            ),
            season: v.pipe(v.pipe(v.number(), v.integer()), v.description('The season number')),
            type: MarkTypeSchema,
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrobble/shows/:show_id',
    sValidator(
      'param',
      v.object({
        show_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ embed: v.literal('episode') }))),
    (c) => { throw new Error('Not implemented') },
  )
