import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reactionsGetHandler = new Hono().get(
  '/reactions.get',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      channel: z.string().exactOptional(),
      file: z.string().exactOptional(),
      file_comment: z.string().exactOptional(),
      full: z.stringbool().exactOptional(),
      timestamp: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
