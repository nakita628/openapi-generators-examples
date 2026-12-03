import { t, type UnwrapSchema } from 'elysia'

export const RouteModel = {
  getRouteQuery: t.Object({
    point: t.Array(t.String()),
    point_hint: t.Optional(t.Array(t.String())),
    snap_prevention: t.Optional(t.Array(t.String())),
    vehicle: t.Optional(
      t.UnionEnum(
        ['car', 'bike', 'foot', 'hike', 'mtb', 'racingbike', 'scooter', 'truck', 'small_truck'],
        { default: 'car' },
      ),
    ),
    curbside: t.Optional(t.Array(t.UnionEnum(['any', 'right', 'left'], { default: undefined }))),
    turn_costs: t.Optional(t.Boolean({ default: false })),
    locale: t.Optional(t.String({ default: 'en' })),
    elevation: t.Optional(t.Boolean({ default: false })),
    details: t.Optional(t.Array(t.String())),
    optimize: t.Optional(t.String({ default: 'false' })),
    instructions: t.Optional(t.Boolean({ default: true })),
    calc_points: t.Optional(t.Boolean({ default: true })),
    debug: t.Optional(t.Boolean({ default: false })),
    points_encoded: t.Optional(t.Boolean({ default: true })),
    'ch.disable': t.Optional(t.Boolean({ default: false })),
    weighting: t.Optional(t.String({ default: 'fastest' })),
    heading: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    heading_penalty: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 120 }),
    ),
    pass_through: t.Optional(t.Boolean({ default: false })),
    block_area: t.Optional(t.String()),
    avoid: t.Optional(t.String()),
    algorithm: t.Optional(t.UnionEnum(['round_trip', 'alternative_route'], { default: undefined })),
    'round_trip.distance': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10000 }),
    ),
    'round_trip.seed': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'alternative_route.max_paths': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 2 }),
    ),
    'alternative_route.max_weight_factor': t.Optional(t.Number({ default: 1.4 })),
    'alternative_route.max_share_factor': t.Optional(t.Number({ default: 0.6 })),
  }),
} as const

export type RouteModel = { [k in keyof typeof RouteModel]: UnwrapSchema<(typeof RouteModel)[k]> }
