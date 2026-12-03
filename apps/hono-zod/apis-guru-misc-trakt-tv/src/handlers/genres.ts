import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const genresHandler = new Hono().get(
  '/genres/:type',
  sValidator('param', z.object({ type: z.enum(['movies', 'shows']) })),
  sValidator(
    'header',
    z.object({
      'trakt-api-version': z.string().exactOptional(),
      'trakt-api-key': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
