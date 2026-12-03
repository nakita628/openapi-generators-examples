import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateDeliveryPoolSchema,
  DeliveryPoolHoursSchema,
  EstimatedTimeSchema,
  PatchDeliveryPoolSchema,
} from '../components'

export const deliveryHandler = new Hono()
  .get(
    '/delivery/estimate',
    tbValidator(
      'query',
      Type.Object({
        restaurantReference: Type.String(),
        toLat: Type.Optional(Type.String()),
        toLon: Type.Optional(Type.String()),
        toPostcode: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/delivery/pools', (c) => { throw new Error('Not implemented') })
  .post('/delivery/pools', tbValidator('json', CreateDeliveryPoolSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/delivery/pools/:deliveryPoolId',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    tbValidator('json', CreateDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    tbValidator('json', PatchDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    tbValidator('json', EstimatedTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    tbValidator('json', DeliveryPoolHoursSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    tbValidator('param', Type.Object({ deliveryPoolId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          restaurants: Type.Optional(
            Type.Array(Type.Number(), {
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        },
        { examples: [{ restaurants: [123, 456] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
