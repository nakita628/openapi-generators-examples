import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OfflineRestaurantsRequestModelSchema, UserRoleSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    sValidator('param', v.object({ tenant: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-je-requester': v.string(), 'x-je-user-role': UserRoleSchema }),
    ),
    sValidator('json', OfflineRestaurantsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    sValidator('param', v.object({ tenant: v.string(), id: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-je-requester': v.string(), 'x-je-user-role': UserRoleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
