import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const networksHandler = new Hono().get(
  '/networks',
  sValidator(
    'header',
    z.object({
      'trakt-api-version': z.string().exactOptional(),
      'trakt-api-key': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
