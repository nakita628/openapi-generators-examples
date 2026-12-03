import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    z.object({
      package: z.string().exactOptional(),
      ip: z.string(),
      format: z.enum(['json', 'xml']).exactOptional(),
      key: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
