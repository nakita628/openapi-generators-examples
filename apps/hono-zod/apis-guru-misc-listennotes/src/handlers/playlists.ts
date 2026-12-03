import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    sValidator(
      'query',
      z.object({
        sort: z
          .enum(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a'])
          .default('recent_added_first')
          .meta({ examples: ['recent_added_first'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z
          .enum(['episode_list', 'podcast_list'])
          .default('episode_list')
          .meta({ examples: ['episode_list'] })
          .exactOptional(),
        last_timestamp_ms: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        sort: z
          .enum([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
          ])
          .default('recent_added_first')
          .meta({ examples: ['recent_added_first'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
