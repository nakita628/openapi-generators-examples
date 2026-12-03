import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRegionSchema, UpdateRegionSchema } from '../components'

export const regionsHandler = new Hono()
  .get(
    '/regions',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', CreateRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/regions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/regions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/regions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', UpdateRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-proxy-api-key',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-ssh-gateway-api-key',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/regions/:id/regenerate-snapshot-manager-credentials',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
