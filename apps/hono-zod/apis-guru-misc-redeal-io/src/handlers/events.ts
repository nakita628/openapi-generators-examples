import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    z.object({
      company: z.string().exactOptional(),
      site: z.string().exactOptional(),
      deal: z.string().exactOptional(),
      type: z.enum(['all', 'clicks', 'contacts']).exactOptional(),
      nexttoken: z.string().exactOptional(),
      queryexecutionid: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
