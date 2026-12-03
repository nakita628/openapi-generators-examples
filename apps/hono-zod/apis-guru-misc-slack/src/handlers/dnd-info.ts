import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dndInfoHandler = new Hono().get(
  '/dnd.info',
  sValidator(
    'query',
    z.object({ token: z.string().exactOptional(), user: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
