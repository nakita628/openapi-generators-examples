import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    sValidator(
      'query',
      z.object({
        ignore_collected: z.enum(['true', 'false']).exactOptional(),
        ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/movies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recommendations/shows',
    sValidator(
      'query',
      z.object({
        ignore_collected: z.enum(['true', 'false']).exactOptional(),
        ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/shows/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
