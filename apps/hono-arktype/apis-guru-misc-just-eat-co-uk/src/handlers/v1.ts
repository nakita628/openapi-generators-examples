import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OfflineRestaurantsRequestModelSchema, UserRoleSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    sValidator('param', type({ tenant: 'string' })),
    sValidator('header', type({ 'x-je-requester': 'string', 'x-je-user-role': UserRoleSchema })),
    sValidator('json', OfflineRestaurantsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    sValidator('param', type({ tenant: 'string', id: 'string' })),
    sValidator('header', type({ 'x-je-requester': 'string', 'x-je-user-role': UserRoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
