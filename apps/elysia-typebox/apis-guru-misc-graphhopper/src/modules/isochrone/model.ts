import { t, type UnwrapSchema } from 'elysia'

export const IsochroneModel = {
  getIsochroneQuery: t.Object({
    point: t.String(),
    time_limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 600 }),
    ),
    distance_limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    vehicle: t.Optional(
      t.UnionEnum(
        ['car', 'bike', 'foot', 'hike', 'mtb', 'racingbike', 'scooter', 'truck', 'small_truck'],
        { default: 'car' },
      ),
    ),
    buckets: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    reverse_flow: t.Optional(t.Boolean({ default: false })),
    weighting: t.Optional(t.UnionEnum(['fastest', 'shortest'], { default: 'fastest' })),
  }),
} as const

export type IsochroneModel = {
  [k in keyof typeof IsochroneModel]: UnwrapSchema<(typeof IsochroneModel)[k]>
}
