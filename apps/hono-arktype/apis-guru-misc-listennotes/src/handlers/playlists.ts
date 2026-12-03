import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    sValidator(
      'query',
      type({
        'sort?': "'recent_added_first' | 'oldest_added_first' | 'name_a_to_z' | 'name_z_to_a'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'type?': "'episode_list' | 'podcast_list'",
        'last_timestamp_ms?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?':
          "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first'",
      }),
    ),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
