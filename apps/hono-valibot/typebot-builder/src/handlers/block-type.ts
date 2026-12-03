import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  sValidator('param', v.object({ blockType: v.string() })),
  sValidator('query', v.partial(v.object({ clientId: v.string(), state: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
