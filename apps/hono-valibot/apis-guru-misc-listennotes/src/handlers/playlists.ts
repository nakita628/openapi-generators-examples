import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    sValidator(
      'query',
      v.object({
        sort: v.pipe(
          v.optional(
            v.picklist(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a']),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.pipe(
          v.optional(v.picklist(['episode_list', 'podcast_list']), 'episode_list'),
          v.metadata({ examples: ['episode_list'] }),
        ),
        last_timestamp_ms: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'recent_added_first',
              'oldest_added_first',
              'recent_published_first',
              'oldest_published_first',
            ]),
            'recent_added_first',
          ),
          v.metadata({ examples: ['recent_added_first'] }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
