import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  V3DeparturesResponseSchema,
  V3DirectionsResponseSchema,
  V3DisruptionModesResponseSchema,
  V3DisruptionResponseSchema,
  V3DisruptionsResponseSchema,
  V3FareEstimateResponseSchema,
  V3OutletGeolocationResponseSchema,
  V3OutletResponseSchema,
  V3RouteResponseSchema,
  V3RouteTypesResponseSchema,
  V3RunResponseSchema,
  V3RunsResponseSchema,
  V3SearchResultSchema,
  V3StopResponseSchema,
  V3StoppingPatternSchema,
  V3StopsByDistanceResponseSchema,
  V3StopsOnRouteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3DeparturesRouteTypeRouteTypeStopStopId: t.procedure
    .input(
      type({
        route_type: '0 | 1 | 2 | 3 | 4',
        stop_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'platform_numbers?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'direction_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'gtfs?': 'boolean',
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_cancelled?': 'boolean',
        'look_backwards?': 'boolean',
        'expand?': type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
        'include_geopath?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DeparturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId: t.procedure
    .input(
      type({
        route_type: '0 | 1 | 2 | 3 | 4',
        stop_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        route_id: 'string',
        'direction_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'gtfs?': 'boolean',
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_cancelled?': 'boolean',
        'look_backwards?': 'boolean',
        'expand?': type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
        'include_geopath?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DeparturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsRouteRouteId: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionId: t.procedure
    .input(
      type({
        direction_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionIdRouteTypeRouteType: t.procedure
    .input(
      type({
        direction_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        route_type: '0 | 1 | 2 | 3 | 4',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Disruptions: t.procedure
    .input(
      type({
        'route_types?': type('0 | 1 | 2 | 3 | 4').array(),
        'disruption_modes?': type(
          type.enumerated(1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100),
        ).array(),
        'disruption_status?': "'current' | 'planned'",
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsModes: t.procedure
    .input(type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' }))
    .output(V3DisruptionModesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteId: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'disruption_status?': "'current' | 'planned'",
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteIdStopStopId: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        stop_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'disruption_status?': "'current' | 'planned'",
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsStopStopId: t.procedure
    .input(
      type({
        stop_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'disruption_status?': "'current' | 'planned'",
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsDisruptionId: t.procedure
    .input(
      type({
        disruption_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3DisruptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3FareEstimateMinZoneMinZoneMaxZoneMaxZone: t.procedure
    .input(
      type({
        minZone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        maxZone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'journey_touch_on_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'journey_touch_off_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_journey_in_free_tram_zone?': 'boolean',
        'travelled_route_types?': type('0 | 1 | 2 | 3 | 4').array(),
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3FareEstimateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Outlets: t.procedure
    .input(
      type({
        'max_results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3OutletResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OutletsLocationLatitudeLongitude: t.procedure
    .input(
      type({
        latitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        longitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'max_distance?': 'number',
        'max_results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3OutletGeolocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PatternRunRunRefRouteTypeRouteType: t.procedure
    .input(
      type({
        run_ref: 'string',
        route_type: '0 | 1 | 2 | 3 | 4',
        expand: type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
        'stop_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_skipped_stops?': 'boolean',
        'include_geopath?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3StoppingPatternSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RouteTypes: t.procedure
    .input(type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' }))
    .output(V3RouteTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Routes: t.procedure
    .input(
      type({
        'route_types?': type('0 | 1 | 2 | 3 | 4').array(),
        'route_name?': 'string',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RoutesRouteId: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_geopath?': 'boolean',
        'geopath_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteId: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        route_type: '0 | 1 | 2 | 3 | 4',
        expand: type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRef: t.procedure
    .input(
      type({
        run_ref: 'string',
        expand: type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_geopath?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRefRouteTypeRouteType: t.procedure
    .input(
      type({
        run_ref: 'string',
        route_type: '0 | 1 | 2 | 3 | 4',
        expand: type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
        'date_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_geopath?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3RunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchSearchTerm: t.procedure
    .input(
      type({
        search_term: 'string',
        'route_types?': type('0 | 1 | 2 | 3 | 4').array(),
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'max_distance?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'include_addresses?': 'boolean',
        'include_outlets?': 'boolean',
        'match_stop_by_suburb?': 'boolean',
        'match_route_by_suburb?': 'boolean',
        'match_stop_by_gtfs_stop_id?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsLocationLatitudeLongitude: t.procedure
    .input(
      type({
        latitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        longitude: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'route_types?': type('0 | 1 | 2 | 3 | 4').array(),
        'max_results?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_distance?': 'number',
        'stop_disruptions?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3StopsByDistanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      type({
        route_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        route_type: '0 | 1 | 2 | 3 | 4',
        'direction_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'stop_disruptions?': 'boolean',
        'include_geopath?': 'boolean',
        'geopath_utc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3StopsOnRouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsStopIdRouteTypeRouteType: t.procedure
    .input(
      type({
        stop_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        route_type: '0 | 1 | 2 | 3 | 4',
        'stop_location?': 'boolean',
        'stop_amenities?': 'boolean',
        'stop_accessibility?': 'boolean',
        'stop_contact?': 'boolean',
        'stop_ticket?': 'boolean',
        'gtfs?': 'boolean',
        'stop_staffing?': 'boolean',
        'stop_disruptions?': 'boolean',
        'token?': 'string',
        'devid?': 'string',
        'signature?': 'string',
      }),
    )
    .output(V3StopResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
