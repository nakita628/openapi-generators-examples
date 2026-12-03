import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  Departures_GetForStopParams: t.Object({
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    stop_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Departures_GetForStopQuery: t.Object({
    platform_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    direction_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    gtfs: t.Optional(t.Boolean()),
    date_utc: t.Optional(t.Date()),
    max_results: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    include_cancelled: t.Optional(t.Boolean()),
    look_backwards: t.Optional(t.Boolean()),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'All',
            'Stop',
            'Route',
            'Run',
            'Direction',
            'Disruption',
            'VehicleDescriptor',
            'VehiclePosition',
            'None',
          ],
          { default: undefined },
        ),
      ),
    ),
    include_geopath: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Departures_GetForStopAndRouteParams: t.Object({
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    stop_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    route_id: t.String(),
  }),
  Departures_GetForStopAndRouteQuery: t.Object({
    direction_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    gtfs: t.Optional(t.Boolean()),
    date_utc: t.Optional(t.Date()),
    max_results: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    include_cancelled: t.Optional(t.Boolean()),
    look_backwards: t.Optional(t.Boolean()),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'All',
            'Stop',
            'Route',
            'Run',
            'Direction',
            'Disruption',
            'VehicleDescriptor',
            'VehiclePosition',
            'None',
          ],
          { default: undefined },
        ),
      ),
    ),
    include_geopath: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Directions_ForRouteParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Directions_ForRouteQuery: t.Object({
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Directions_ForDirectionParams: t.Object({
    direction_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Directions_ForDirectionQuery: t.Object({
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Directions_ForDirectionAndTypeParams: t.Object({
    direction_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  Directions_ForDirectionAndTypeQuery: t.Object({
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Disruptions_GetAllDisruptionsQuery: t.Object({
    route_types: t.Optional(t.Array(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }))),
    disruption_modes: t.Optional(
      t.Array(
        t.UnionEnum([1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100], { default: undefined }),
      ),
    ),
    disruption_status: t.Optional(t.UnionEnum(['current', 'planned'], { default: undefined })),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Disruptions_GetDisruptionModesQuery: t.Object({
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Disruptions_GetDisruptionsByRouteParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Disruptions_GetDisruptionsByRouteQuery: t.Object({
    disruption_status: t.Optional(t.UnionEnum(['current', 'planned'], { default: undefined })),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Disruptions_GetDisruptionsByRouteAndStopParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    stop_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Disruptions_GetDisruptionsByRouteAndStopQuery: t.Object({
    disruption_status: t.Optional(t.UnionEnum(['current', 'planned'], { default: undefined })),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Disruptions_GetDisruptionsByStopParams: t.Object({
    stop_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Disruptions_GetDisruptionsByStopQuery: t.Object({
    disruption_status: t.Optional(t.UnionEnum(['current', 'planned'], { default: undefined })),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Disruptions_GetDisruptionByIdParams: t.Object({
    disruption_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Disruptions_GetDisruptionByIdQuery: t.Object({
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  FareEstimate_GetFareEstimateByZoneParams: t.Object({
    minZone: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    maxZone: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  FareEstimate_GetFareEstimateByZoneQuery: t.Object({
    journey_touch_on_utc: t.Optional(t.Date()),
    journey_touch_off_utc: t.Optional(t.Date()),
    is_journey_in_free_tram_zone: t.Optional(t.Boolean()),
    travelled_route_types: t.Optional(
      t.Array(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })),
    ),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Outlets_GetAllOutletsQuery: t.Object({
    max_results: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Patterns_GetPatternByRunParams: t.Object({
    run_ref: t.String(),
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  Patterns_GetPatternByRunQuery: t.Object({
    expand: t.Array(
      t.UnionEnum(
        [
          'All',
          'Stop',
          'Route',
          'Run',
          'Direction',
          'Disruption',
          'VehicleDescriptor',
          'VehiclePosition',
          'None',
        ],
        { default: undefined },
      ),
    ),
    stop_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    date_utc: t.Optional(t.Date()),
    include_skipped_stops: t.Optional(t.Boolean()),
    include_geopath: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  RouteTypes_GetRouteTypesQuery: t.Object({
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Routes_OneOrMoreRoutesQuery: t.Object({
    route_types: t.Optional(t.Array(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }))),
    route_name: t.Optional(t.String()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Routes_RouteFromIdParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Routes_RouteFromIdQuery: t.Object({
    include_geopath: t.Optional(t.Boolean()),
    geopath_utc: t.Optional(t.Date()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Runs_ForRouteParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Runs_ForRouteQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'], {
          default: undefined,
        }),
      ),
    ),
    date_utc: t.Optional(t.Date()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Runs_ForRouteAndRouteTypeParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  Runs_ForRouteAndRouteTypeQuery: t.Object({
    expand: t.Array(
      t.UnionEnum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'], { default: undefined }),
    ),
    date_utc: t.Optional(t.Date()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Runs_ForRunParams: t.Object({ run_ref: t.String() }),
  Runs_ForRunQuery: t.Object({
    expand: t.Array(
      t.UnionEnum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'], { default: undefined }),
    ),
    date_utc: t.Optional(t.Date()),
    include_geopath: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Runs_ForRunAndRouteTypeParams: t.Object({
    run_ref: t.String(),
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  Runs_ForRunAndRouteTypeQuery: t.Object({
    expand: t.Array(
      t.UnionEnum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'], { default: undefined }),
    ),
    date_utc: t.Optional(t.Date()),
    include_geopath: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Search_SearchParams: t.Object({ search_term: t.String() }),
  Search_SearchQuery: t.Object({
    route_types: t.Optional(t.Array(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }))),
    latitude: t.Optional(t.Number({ format: 'float' })),
    longitude: t.Optional(t.Number({ format: 'float' })),
    max_distance: t.Optional(t.Number({ format: 'float' })),
    include_addresses: t.Optional(t.Boolean()),
    include_outlets: t.Optional(t.Boolean()),
    match_stop_by_suburb: t.Optional(t.Boolean()),
    match_route_by_suburb: t.Optional(t.Boolean()),
    match_stop_by_gtfs_stop_id: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Stops_StopsForRouteParams: t.Object({
    route_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  Stops_StopsForRouteQuery: t.Object({
    direction_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    stop_disruptions: t.Optional(t.Boolean()),
    include_geopath: t.Optional(t.Boolean()),
    geopath_utc: t.Optional(t.Date()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
  Stops_StopDetailsParams: t.Object({
    stop_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    route_type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
          t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  Stops_StopDetailsQuery: t.Object({
    stop_location: t.Optional(t.Boolean()),
    stop_amenities: t.Optional(t.Boolean()),
    stop_accessibility: t.Optional(t.Boolean()),
    stop_contact: t.Optional(t.Boolean()),
    stop_ticket: t.Optional(t.Boolean()),
    gtfs: t.Optional(t.Boolean()),
    stop_staffing: t.Optional(t.Boolean()),
    stop_disruptions: t.Optional(t.Boolean()),
    token: t.Optional(t.String()),
    devid: t.Optional(t.String()),
    signature: t.Optional(t.String()),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
