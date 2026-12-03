import { Elysia } from 'elysia'
import {
  V2ObjectSchema,
  V3DepartureSchema,
  V3DeparturesResponseSchema,
  V3DirectionSchema,
  V3DirectionWithDescriptionSchema,
  V3DirectionsResponseSchema,
  V3DisruptionSchema,
  V3DisruptionDirectionSchema,
  V3DisruptionModeSchema,
  V3DisruptionModesResponseSchema,
  V3DisruptionResponseSchema,
  V3DisruptionRouteSchema,
  V3DisruptionStopSchema,
  V3DisruptionsSchema,
  V3DisruptionsResponseSchema,
  V3ErrorResponseSchema,
  V3FareEstimateResponseSchema,
  V3OutletSchema,
  V3OutletResponseSchema,
  V3PatternDepartureSchema,
  V3ResultOutletSchema,
  V3ResultRouteSchema,
  V3ResultStopSchema,
  V3RouteResponseSchema,
  V3RouteServiceStatusSchema,
  V3RouteTypeSchema,
  V3RouteTypesResponseSchema,
  V3RunSchema,
  V3RunResponseSchema,
  V3RunsResponseSchema,
  V3SearchResultSchema,
  V3StatusSchema,
  V3StopAccessibilitySchema,
  V3StopAccessibilityWheelchairSchema,
  V3StopAmenityDetailsSchema,
  V3StopDetailsSchema,
  V3StopGpsSchema,
  V3StopLocationSchema,
  V3StopModelSchema,
  V3StopOnRouteSchema,
  V3StopResponseSchema,
  V3StopStaffingSchema,
  V3StopTicketSchema,
  V3StoppingPatternSchema,
  V3StoppingPatternStopSchema,
  V3StopsOnRouteResponseSchema,
  V3VehicleDescriptorSchema,
  V3VehiclePositionSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    V2Object: V2ObjectSchema,
    V3Departure: V3DepartureSchema,
    V3DeparturesResponse: V3DeparturesResponseSchema,
    V3Direction: V3DirectionSchema,
    V3DirectionWithDescription: V3DirectionWithDescriptionSchema,
    V3DirectionsResponse: V3DirectionsResponseSchema,
    V3Disruption: V3DisruptionSchema,
    V3DisruptionDirection: V3DisruptionDirectionSchema,
    V3DisruptionMode: V3DisruptionModeSchema,
    V3DisruptionModesResponse: V3DisruptionModesResponseSchema,
    V3DisruptionResponse: V3DisruptionResponseSchema,
    V3DisruptionRoute: V3DisruptionRouteSchema,
    V3DisruptionStop: V3DisruptionStopSchema,
    V3Disruptions: V3DisruptionsSchema,
    V3DisruptionsResponse: V3DisruptionsResponseSchema,
    V3ErrorResponse: V3ErrorResponseSchema,
    V3FareEstimateResponse: V3FareEstimateResponseSchema,
    V3Outlet: V3OutletSchema,
    V3OutletResponse: V3OutletResponseSchema,
    V3PatternDeparture: V3PatternDepartureSchema,
    V3ResultOutlet: V3ResultOutletSchema,
    V3ResultRoute: V3ResultRouteSchema,
    V3ResultStop: V3ResultStopSchema,
    V3RouteResponse: V3RouteResponseSchema,
    V3RouteServiceStatus: V3RouteServiceStatusSchema,
    V3RouteType: V3RouteTypeSchema,
    V3RouteTypesResponse: V3RouteTypesResponseSchema,
    V3Run: V3RunSchema,
    V3RunResponse: V3RunResponseSchema,
    V3RunsResponse: V3RunsResponseSchema,
    V3SearchResult: V3SearchResultSchema,
    V3Status: V3StatusSchema,
    V3StopAccessibility: V3StopAccessibilitySchema,
    V3StopAccessibilityWheelchair: V3StopAccessibilityWheelchairSchema,
    V3StopAmenityDetails: V3StopAmenityDetailsSchema,
    V3StopDetails: V3StopDetailsSchema,
    V3StopGps: V3StopGpsSchema,
    V3StopLocation: V3StopLocationSchema,
    V3StopModel: V3StopModelSchema,
    V3StopOnRoute: V3StopOnRouteSchema,
    V3StopResponse: V3StopResponseSchema,
    V3StopStaffing: V3StopStaffingSchema,
    V3StopTicket: V3StopTicketSchema,
    V3StoppingPattern: V3StoppingPatternSchema,
    V3StoppingPatternStop: V3StoppingPatternStopSchema,
    V3StopsOnRouteResponse: V3StopsOnRouteResponseSchema,
    V3VehicleDescriptor: V3VehicleDescriptorSchema,
    V3VehiclePosition: V3VehiclePositionSchema,
  })
  .get('/v3/departures/route_type/:route_type/stop/:stop_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Departures_GetForStopParams,
    query: V3Model.Departures_GetForStopQuery,
    response: { 200: 'V3DeparturesResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Departures'],
      summary: 'View departures for all routes from a stop',
      operationId: 'Departures_GetForStop',
    },
  })
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id/route/:route_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V3Model.Departures_GetForStopAndRouteParams,
      query: V3Model.Departures_GetForStopAndRouteQuery,
      response: { 200: 'V3DeparturesResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
      detail: {
        tags: ['Departures'],
        summary: 'View departures for a specific route from a stop',
        operationId: 'Departures_GetForStopAndRoute',
      },
    },
  )
  .get('/v3/directions/route/:route_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Directions_ForRouteParams,
    query: V3Model.Directions_ForRouteQuery,
    response: { 200: 'V3DirectionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Directions'],
      summary: 'View directions that a route travels in',
      operationId: 'Directions_ForRoute',
    },
  })
  .get('/v3/directions/:direction_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Directions_ForDirectionParams,
    query: V3Model.Directions_ForDirectionQuery,
    response: { 200: 'V3DirectionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Directions'],
      summary: 'View all routes for a direction of travel',
      operationId: 'Directions_ForDirection',
    },
  })
  .get('/v3/directions/:direction_id/route_type/:route_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Directions_ForDirectionAndTypeParams,
    query: V3Model.Directions_ForDirectionAndTypeQuery,
    response: { 200: 'V3DirectionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Directions'],
      summary: 'View all routes of a particular type for a direction of travel',
      operationId: 'Directions_ForDirectionAndType',
    },
  })
  .get('/v3/disruptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.Disruptions_GetAllDisruptionsQuery,
    response: { 200: 'V3DisruptionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Disruptions'],
      summary: 'View all disruptions for all route types',
      operationId: 'Disruptions_GetAllDisruptions',
    },
  })
  .get('/v3/disruptions/modes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.Disruptions_GetDisruptionModesQuery,
    response: { 200: 'V3DisruptionModesResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Disruptions'],
      summary: 'Get all disruption modes',
      operationId: 'Disruptions_GetDisruptionModes',
    },
  })
  .get('/v3/disruptions/route/:route_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Disruptions_GetDisruptionsByRouteParams,
    query: V3Model.Disruptions_GetDisruptionsByRouteQuery,
    response: { 200: 'V3DisruptionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Disruptions'],
      summary: 'View all disruptions for a particular route',
      operationId: 'Disruptions_GetDisruptionsByRoute',
    },
  })
  .get('/v3/disruptions/route/:route_id/stop/:stop_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Disruptions_GetDisruptionsByRouteAndStopParams,
    query: V3Model.Disruptions_GetDisruptionsByRouteAndStopQuery,
    response: { 200: 'V3DisruptionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Disruptions'],
      summary: 'View all disruptions for a particular route and stop',
      operationId: 'Disruptions_GetDisruptionsByRouteAndStop',
    },
  })
  .get('/v3/disruptions/stop/:stop_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Disruptions_GetDisruptionsByStopParams,
    query: V3Model.Disruptions_GetDisruptionsByStopQuery,
    response: { 200: 'V3DisruptionsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Disruptions'],
      summary: 'View all disruptions for a particular stop',
      operationId: 'Disruptions_GetDisruptionsByStop',
    },
  })
  .get('/v3/disruptions/:disruption_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Disruptions_GetDisruptionByIdParams,
    query: V3Model.Disruptions_GetDisruptionByIdQuery,
    response: { 200: 'V3DisruptionResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Disruptions'],
      summary: 'View a specific disruption',
      operationId: 'Disruptions_GetDisruptionById',
    },
  })
  .get('/v3/fare_estimate/min_zone/:minZone/max_zone/:maxZone', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.FareEstimate_GetFareEstimateByZoneParams,
    query: V3Model.FareEstimate_GetFareEstimateByZoneQuery,
    response: { 200: 'V3FareEstimateResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['FareEstimate'],
      summary: 'Estimate a fare by zone',
      operationId: 'FareEstimate_GetFareEstimateByZone',
    },
  })
  .get('/v3/outlets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.Outlets_GetAllOutletsQuery,
    response: { 200: 'V3OutletResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Outlets'],
      summary: 'List all ticket outlets',
      operationId: 'Outlets_GetAllOutlets',
    },
  })
  .get('/v3/pattern/run/:run_ref/route_type/:route_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Patterns_GetPatternByRunParams,
    query: V3Model.Patterns_GetPatternByRunQuery,
    response: { 200: 'V3StoppingPattern', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Patterns'],
      summary: 'View the stopping pattern for a specific trip/service run',
      operationId: 'Patterns_GetPatternByRun',
    },
  })
  .get('/v3/route_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.RouteTypes_GetRouteTypesQuery,
    response: { 200: 'V3RouteTypesResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['RouteTypes'],
      summary: 'View all route types and their names',
      operationId: 'RouteTypes_GetRouteTypes',
    },
  })
  .get('/v3/routes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.Routes_OneOrMoreRoutesQuery,
    response: { 200: 'V3RouteResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Routes'],
      summary: 'View route names and numbers for all routes',
      operationId: 'Routes_OneOrMoreRoutes',
    },
  })
  .get('/v3/routes/:route_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Routes_RouteFromIdParams,
    query: V3Model.Routes_RouteFromIdQuery,
    response: { 200: 'V3RouteResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Routes'],
      summary: 'View route name and number for specific route ID',
      operationId: 'Routes_RouteFromId',
    },
  })
  .get('/v3/runs/route/:route_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Runs_ForRouteParams,
    query: V3Model.Runs_ForRouteQuery,
    response: { 200: 'V3RunsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Runs'],
      summary: 'View all trip/service runs for a specific route ID',
      operationId: 'Runs_ForRoute',
    },
  })
  .get('/v3/runs/route/:route_id/route_type/:route_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Runs_ForRouteAndRouteTypeParams,
    query: V3Model.Runs_ForRouteAndRouteTypeQuery,
    response: { 200: 'V3RunsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Runs'],
      summary: 'View all trip/service runs for a specific route ID and route type',
      operationId: 'Runs_ForRouteAndRouteType',
    },
  })
  .get('/v3/runs/:run_ref', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Runs_ForRunParams,
    query: V3Model.Runs_ForRunQuery,
    response: { 200: 'V3RunsResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Runs'],
      summary: 'View all trip/service runs for a specific run_ref',
      operationId: 'Runs_ForRun',
    },
  })
  .get('/v3/runs/:run_ref/route_type/:route_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Runs_ForRunAndRouteTypeParams,
    query: V3Model.Runs_ForRunAndRouteTypeQuery,
    response: { 200: 'V3RunResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Runs'],
      summary: 'View the trip/service run for a specific run_ref and route type',
      operationId: 'Runs_ForRunAndRouteType',
    },
  })
  .get('/v3/search/:search_term', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Search_SearchParams,
    query: V3Model.Search_SearchQuery,
    response: { 200: 'V3SearchResult', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Search'],
      summary: 'View stops, routes and myki ticket outlets that match the search term',
      operationId: 'Search_Search',
    },
  })
  .get('/v3/stops/route/:route_id/route_type/:route_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Stops_StopsForRouteParams,
    query: V3Model.Stops_StopsForRouteQuery,
    response: { 200: 'V3StopsOnRouteResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Stops'],
      summary: 'View all stops on a specific route',
      operationId: 'Stops_StopsForRoute',
    },
  })
  .get('/v3/stops/:stop_id/route_type/:route_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Stops_StopDetailsParams,
    query: V3Model.Stops_StopDetailsQuery,
    response: { 200: 'V3StopResponse', 400: 'V3ErrorResponse', 403: 'V3ErrorResponse' },
    detail: {
      tags: ['Stops'],
      summary: 'View facilities at a specific stop (Metro and V/Line stations only)',
      operationId: 'Stops_StopDetails',
    },
  })
