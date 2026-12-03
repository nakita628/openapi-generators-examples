import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SubmitPodcastFormSchema } from '../components'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    sValidator(
      'form',
      type({
        'ids?': type('string').describe('Comma-separated list of podcast ids.'),
        'itunes_ids?': type('string').describe(
          'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
        ),
        'next_episode_pub_date?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
          ),
        'rsses?': type('string').describe('Comma-separated rss urls.'),
        'show_latest_episodes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1')
          .describe(
            'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
          ),
        'spotify_ids?': type('string').describe(
          'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcasts/submit',
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    sValidator('form', SubmitPodcastFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'next_episode_pub_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'recent_first' | 'oldest_first'",
      }),
    ),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/podcasts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/audience',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/recommendations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'safe_mode?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
      }),
    ),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
