import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateApiKeySchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', CreateApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/current',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:userId/:name',
    sValidator('param', v.object({ userId: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
