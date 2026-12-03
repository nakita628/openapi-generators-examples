import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const logoutHandler = new Hono().post(
  '/logout',
  sValidator('query', v.partial(v.object({ scope: v.picklist(['global', 'local', 'others']) }))),
  (c) => { throw new Error('Not implemented') },
)
