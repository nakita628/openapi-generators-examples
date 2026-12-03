import { t, type UnwrapSchema } from 'elysia'

export const UsModel = {
  aerodromes_by_distance_us_v1_aerodromes_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  aerodromes_by_poly_us_v1_aerodromes_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  aerodromes_by_route_us_v1_aerodromes_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  asp_by_distance_us_v1_airspace_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  asp_by_poly_us_v1_airspace_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  asp_by_route_us_v1_airspace_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  obstacles_by_distance_us_v1_obstacles_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  obstacles_by_poly_us_v1_obstacles_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  obstacles_by_route_us_v1_obstacles_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  tfr_by_distance_us_v1_restrictions_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  tfr_by_poly_us_v1_restrictions_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  tfr_by_route_us_v1_restrictions_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  ssa_by_distance_us_v1_ssa_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  ssa_by_poly_us_v1_ssa_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  ssa_by_route_us_v1_ssa_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  uoa_by_distance_us_v1_uoa_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  uoa_by_poly_us_v1_uoa_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  uoa_by_route_us_v1_uoa_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  ven_by_distance_us_v1_venues_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  ven_by_poly_us_v1_venues_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  ven_by_route_us_v1_venues_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  wx_by_distance_us_v1_wx_forecast_distance_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  wx_by_poly_us_v1_wx_forecast_polygon_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  wx_by_route_us_v1_wx_forecast_route_query_postHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type UsModel = { [k in keyof typeof UsModel]: UnwrapSchema<(typeof UsModel)[k]> }
