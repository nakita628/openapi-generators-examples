import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    sValidator(
      'query',
      v.object({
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
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curated_podcasts/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['SDFKduyJ47r'] })) }),
    ),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
