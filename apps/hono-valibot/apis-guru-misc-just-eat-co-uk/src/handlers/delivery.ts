import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        restaurantReference: v.string(),
        toLat: v.optional(v.string()),
        toLon: v.optional(v.string()),
        toPostcode: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/delivery/pools', (c) => { throw new Error('Not implemented') })
  .post('/delivery/pools', sValidator('json', CreateDeliveryPoolSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    sValidator('json', CreateDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    sValidator('json', PatchDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    sValidator('json', EstimatedTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    sValidator('json', DeliveryPoolHoursSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator('param', v.object({ deliveryPoolId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            restaurants: v.pipe(
              v.array(v.number()),
              v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ restaurants: [123, 456] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
