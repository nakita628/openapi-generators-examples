import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EndpointListSchema } from '../components'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  sValidator(
    'query',
    z.object({
      apiID: z.string(),
      apiKey: z.string(),
      siteName: z.string().default('localhost').exactOptional(),
    }),
  ),
  sValidator('json', EndpointListSchema),
  (c) => { throw new Error('Not implemented') },
)
