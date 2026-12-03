import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        restaurantReference: z.string(),
        toLat: z.string().exactOptional(),
        toLon: z.string().exactOptional(),
        toPostcode: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/delivery/pools', (c) => { throw new Error('Not implemented') })
  .post('/delivery/pools', sValidator('json', CreateDeliveryPoolSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    sValidator('json', CreateDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    sValidator('json', PatchDeliveryPoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    sValidator('json', EstimatedTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    sValidator('json', DeliveryPoolHoursSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    sValidator('param', z.object({ deliveryPoolId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          restaurants: z
            .array(z.number())
            .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
            .exactOptional(),
        })
        .meta({ examples: [{ restaurants: [123, 456] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
