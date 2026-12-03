import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const settingsHandler = new Hono().get(
  '/settings/:id',
  sValidator('param', z.object({ id: z.string() })),
  sValidator(
    'query',
    z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
