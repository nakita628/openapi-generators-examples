import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RouteRequestSchema, VehicleProfileIdSchema } from '../components'

export const routeHandler = new Hono()
  .get(
    '/route',
    sValidator(
      'query',
      z.object({
        point: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        point_hint: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        snap_prevention: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        vehicle: VehicleProfileIdSchema.exactOptional(),
        curbside: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['any', 'right', 'left'])),
          )
          .exactOptional(),
        turn_costs: z.stringbool().default(false).exactOptional(),
        locale: z.string().default('en').exactOptional(),
        elevation: z.stringbool().default(false).exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        optimize: z.string().default('false').exactOptional(),
        instructions: z.stringbool().default(true).exactOptional(),
        calc_points: z.stringbool().default(true).exactOptional(),
        debug: z.stringbool().default(false).exactOptional(),
        points_encoded: z.stringbool().default(true).exactOptional(),
        'ch.disable': z.stringbool().default(false).exactOptional(),
        weighting: z.string().default('fastest').exactOptional(),
        heading: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        heading_penalty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(120)
          .exactOptional(),
        pass_through: z.stringbool().default(false).exactOptional(),
        block_area: z.string().exactOptional(),
        avoid: z.string().exactOptional(),
        algorithm: z.enum(['round_trip', 'alternative_route']).exactOptional(),
        'round_trip.distance': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10000)
          .exactOptional(),
        'round_trip.seed': z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'alternative_route.max_paths': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(2)
          .exactOptional(),
        'alternative_route.max_weight_factor': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1.4)
          .exactOptional(),
        'alternative_route.max_share_factor': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0.6)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/route', sValidator('json', RouteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/route/info', (c) => { throw new Error('Not implemented') })
