import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    sValidator(
      'query',
      type({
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
    '/curated_podcasts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
