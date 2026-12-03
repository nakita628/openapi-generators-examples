import { t, type UnwrapSchema } from 'elysia'

export const TrafficModel = {
  VehicleTrafficCountsforRoadSegmentParams: t.Object({
    segment_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  VehicleTrafficCountsforRoadSegmentHeaders: t.Object({
    'x-rapidapi-key': t.String(),
    'x-rapidapi-host': t.String(),
  }),
  FetchNearestRoadSegmentsParams: t.Object({
    latitude: t.Number({ format: 'double' }),
    longitude: t.Number({ format: 'double' }),
  }),
  FetchNearestRoadSegmentsQuery: t.Object({
    n: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  FetchNearestRoadSegmentsHeaders: t.Object({
    'x-rapidapi-key': t.String(),
    'x-rapidapi-host': t.String(),
  }),
} as const

export type TrafficModel = {
  [k in keyof typeof TrafficModel]: UnwrapSchema<(typeof TrafficModel)[k]>
}
