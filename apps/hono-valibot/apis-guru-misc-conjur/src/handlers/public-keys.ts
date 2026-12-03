import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  sValidator(
    'param',
    v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  sValidator(
    'header',
    v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
