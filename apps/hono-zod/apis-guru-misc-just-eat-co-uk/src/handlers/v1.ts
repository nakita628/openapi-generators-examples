import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OfflineRestaurantsRequestModelSchema, UserRoleSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    sValidator('param', z.object({ tenant: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-je-requester': z.string(), 'x-je-user-role': UserRoleSchema }),
    ),
    sValidator('json', OfflineRestaurantsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    sValidator('param', z.object({ tenant: z.string(), id: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-je-requester': z.string(), 'x-je-user-role': UserRoleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
