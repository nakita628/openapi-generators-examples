import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  sValidator('param', z.object({ blockType: z.string() })),
  sValidator(
    'query',
    z.object({ clientId: z.string().exactOptional(), state: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
