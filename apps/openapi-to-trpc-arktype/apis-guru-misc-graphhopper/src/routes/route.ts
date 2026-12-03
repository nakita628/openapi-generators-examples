import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InfoResponseSchema,
  RouteRequestSchema,
  RouteResponseSchema,
  VehicleProfileIdSchema,
} from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(
      type({
        point: 'string[]',
        'point_hint?': 'string[]',
        'snap_prevention?': 'string[]',
        'vehicle?': VehicleProfileIdSchema,
        'curbside?': type("'any' | 'right' | 'left'").array(),
        'turn_costs?': 'boolean',
        'locale?': 'string',
        'elevation?': 'boolean',
        'details?': 'string[]',
        'optimize?': 'string',
        'instructions?': 'boolean',
        'calc_points?': 'boolean',
        'debug?': 'boolean',
        'points_encoded?': 'boolean',
        'ch.disable?': 'boolean',
        'weighting?': 'string',
        'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'heading_penalty?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pass_through?': 'boolean',
        'block_area?': 'string',
        'avoid?': 'string',
        'algorithm?': "'round_trip' | 'alternative_route'",
        'round_trip.distance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'round_trip.seed?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'alternative_route.max_paths?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'alternative_route.max_weight_factor?': 'number',
        'alternative_route.max_share_factor?': 'number',
      }),
    )
    .output(RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoute: t.procedure
    .input(RouteRequestSchema)
    .output(RouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteInfo: t.procedure.output(InfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
