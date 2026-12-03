import { t, type UnwrapSchema } from 'elysia'

export const TraveltimesModel = {
  TravelTime_GetCompareOverlayParams: t.Object({
    z: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pinLat: t.Number({ format: 'double' }),
    pinLon: t.Number({ format: 'double' }),
    mapCenterLat: t.Number({ format: 'double' }),
    mapCenterLon: t.Number({ format: 'double' }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TravelTime_GetCompareOverlayQuery: t.Object({
    scenarioTitle: t.String(),
    timeOfDayId: t.String(),
    modeId: t.String(),
    direction: t.UnionEnum(['Average', 'From', 'To'], { default: undefined }),
    travelTimeInterval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    compareType: t.String(),
    compareValue: t.String(),
  }),
  TravelTime_GetOverlayParams: t.Object({
    z: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pinLat: t.Number({ format: 'double' }),
    pinLon: t.Number({ format: 'double' }),
    mapCenterLat: t.Number({ format: 'double' }),
    mapCenterLon: t.Number({ format: 'double' }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TravelTime_GetOverlayQuery: t.Object({
    scenarioTitle: t.String(),
    timeOfDayId: t.String(),
    modeId: t.String(),
    direction: t.UnionEnum(['Average', 'From', 'To'], { default: undefined }),
    travelTimeInterval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type TraveltimesModel = {
  [k in keyof typeof TraveltimesModel]: UnwrapSchema<(typeof TraveltimesModel)[k]>
}
