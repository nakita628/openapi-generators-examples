import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateApiKeySchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', CreateApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/current',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:userId/:name',
    sValidator('param', type({ userId: 'string', name: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
