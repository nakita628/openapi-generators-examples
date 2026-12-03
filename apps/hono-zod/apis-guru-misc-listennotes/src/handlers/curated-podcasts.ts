import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curated_podcasts/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['SDFKduyJ47r'] }) })),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
