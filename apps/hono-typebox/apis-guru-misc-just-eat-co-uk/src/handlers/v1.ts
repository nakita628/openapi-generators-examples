import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OfflineRestaurantsRequestModelSchema, UserRoleSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-je-requester': Type.String(), 'x-je-user-role': UserRoleSchema }),
    ),
    tbValidator('json', OfflineRestaurantsRequestModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    tbValidator('param', Type.Object({ tenant: Type.String(), id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-je-requester': Type.String(), 'x-je-user-role': UserRoleSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
