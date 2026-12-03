import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateDeliveryPoolSchema,
  DeliveryPoolHoursSchema,
  EstimatedTimeSchema,
  PatchDeliveryPoolSchema,
} from '../components'

export const deliveryHandler = new Hono()
  .get(
    '/delivery/estimate',
    sValidator(
      'query',
      type({
        restaurantReference: 'string',
        'toLat?': 'string',
        'toLon?': 'string',
        'toPostcode?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/delivery/pools', (c) => { throw new Error('Not implemented') })
  .post('/delivery/pools', sValidator('json', CreateDeliveryPoolSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    sValidator('json', CreateDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    sValidator('json', PatchDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    sValidator('json', EstimatedTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    sValidator('json', DeliveryPoolHoursSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator('param', type({ deliveryPoolId: 'string' })),
    sValidator(
      'json',
      type({
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
