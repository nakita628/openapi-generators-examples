import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deliveryFeesHandler = new Hono().get(
  '/delivery-fees/:tenant',
  sValidator('param', z.object({ tenant: z.string() })),
  sValidator(
    'query',
    z.object({
      restaurantIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(200),
      ),
      deliveryTime: z.iso.datetime({ offset: true }),
      zone: z.string().exactOptional(),
      latlong: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
