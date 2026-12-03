import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const V2ObjectSchema = z.object({})

export type V2Object = z.infer<typeof V2ObjectSchema>

export const V2VoidSchema = z.object({})

export type V2Void = z.infer<typeof V2VoidSchema>

export const V3StopDepartureRequestRouteDirectionSchema = z.object({
  direction_id: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'Direction of travel identifier; values returned by Directions API - v3/directions',
    })
    .exactOptional(),
  direction_name: z
    .string()
    .meta({
      description: 'Name of direction of travel; values returned by Directions API - v3/directions',
    }),
  route_id: z
    .string()
    .meta({ description: 'Identifier of route; values returned by Routes API - v3/routes' })
    .exactOptional(),
})

export type V3StopDepartureRequestRouteDirection = z.infer<
  typeof V3StopDepartureRequestRouteDirectionSchema
>

export const V3StopDepartureRequestSchema = z.object({
  gtfs: z
    .boolean()
    .meta({
      description:
        'Indicates that stop_id parameter will accept "GTFS stop_id" data and route_directions[x].route_id parameters will accept route_gtfs_id data',
    })
    .exactOptional(),
  max_results: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: 'Maximum number of results returned' })
    .exactOptional(),
  route_directions: z
    .array(V3StopDepartureRequestRouteDirectionSchema)
    .meta({ description: 'The route directions to find departures for at this stop.' }),
  route_type: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .meta({ description: 'Number identifying transport mode; values returned via RouteTypes API' })
    .exactOptional(),
  stop_id: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({ description: 'Identifier of stop; values returned by Stops API' })
    .exactOptional(),
})

export type V3StopDepartureRequest = z.infer<typeof V3StopDepartureRequestSchema>

export const V3BulkDeparturesRequestSchema = z.object({
  date_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    })
    .exactOptional(),
  expand: z
    .array(
      z.enum([
        'All',
        'Stop',
        'Route',
        'Run',
        'Direction',
        'Disruption',
        'VehicleDescriptor',
        'VehiclePosition',
        'None',
      ]),
    )
    .meta({
      description:
        'List objects to be returned in full (i.e. expanded) - options include: all, stop, route, run, direction, disruption, none',
    })
    .exactOptional(),
  include_cancelled: z
    .boolean()
    .meta({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    })
    .exactOptional(),
  include_geopath: z
    .boolean()
    .meta({ description: 'Indicates if the route geopath should be returned' })
    .exactOptional(),
  look_backwards: z
    .boolean()
    .meta({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    })
    .exactOptional(),
  requests: z
    .array(V3StopDepartureRequestSchema)
    .meta({ description: 'Collection of departure requests' }),
})

export type V3BulkDeparturesRequest = z.infer<typeof V3BulkDeparturesRequestSchema>

export const V3DirectionSchema = z.object({
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  direction_name: z.string().meta({ description: 'Name of direction of travel' }).exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
})

export type V3Direction = z.infer<typeof V3DirectionSchema>

export const V3DisruptionDirectionSchema = z.object({
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  direction_name: z.string().meta({ description: 'Name of direction of travel' }).exactOptional(),
  route_direction_id: z
    .int32()
    .meta({ description: 'Route and direction of travel combination identifier' })
    .exactOptional(),
  service_time: z
    .string()
    .meta({
      description:
        'Time of service to which disruption applies, in 24 hour clock format (HH:MM:SS) AEDT/AEST; returns null if disruption applies to multiple (or no) services',
    })
    .exactOptional(),
})

export type V3DisruptionDirection = z.infer<typeof V3DisruptionDirectionSchema>

export const V3DisruptionRouteSchema = z.object({
  direction: V3DisruptionDirectionSchema.exactOptional(),
  route_gtfs_id: z.string().meta({ description: 'GTFS Identifer of the route' }).exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  route_name: z.string().meta({ description: 'Name of route' }).exactOptional(),
  route_number: z
    .string()
    .meta({ description: 'Route number presented to public (i.e. not route_id)' })
    .exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
})

export type V3DisruptionRoute = z.infer<typeof V3DisruptionRouteSchema>

export const V3DisruptionStopSchema = z.object({
  stop_id: z.int32().exactOptional(),
  stop_name: z.string().exactOptional(),
})

export type V3DisruptionStop = z.infer<typeof V3DisruptionStopSchema>

export const V3DisruptionSchema = z.object({
  colour: z.string().exactOptional(),
  description: z.string().meta({ description: 'Description of the disruption' }).exactOptional(),
  display_on_board: z.boolean().exactOptional(),
  display_status: z.boolean().exactOptional(),
  disruption_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Disruption information identifier' })
    .exactOptional(),
  disruption_status: z
    .string()
    .meta({ description: 'Status of the disruption (e.g. "Planned", "Current")' })
    .exactOptional(),
  disruption_type: z.string().meta({ description: 'Type of disruption' }).exactOptional(),
  from_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time at which disruption begins, in ISO 8601 UTC format' })
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Date and time disruption information was last updated by PTV, in ISO 8601 UTC format',
    })
    .exactOptional(),
  published_on: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Date and time disruption information is published on PTV website, in ISO 8601 UTC format',
    })
    .exactOptional(),
  routes: z
    .array(V3DisruptionRouteSchema)
    .meta({ description: 'Route relevant to a disruption (if applicable)' })
    .exactOptional(),
  stops: z
    .array(V3DisruptionStopSchema)
    .meta({ description: 'Stop relevant to a disruption (if applicable)' })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Headline title summarising disruption information' })
    .exactOptional(),
  to_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Date and time at which disruption ends, in ISO 8601 UTC format (returns null if unknown)',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'URL of relevant article on PTV website' }).exactOptional(),
})

export type V3Disruption = z.infer<typeof V3DisruptionSchema>

export const V3DepartureSchema = z.object({
  at_platform: z
    .boolean()
    .meta({
      description:
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
    })
    .exactOptional(),
  departure_sequence: z
    .int32()
    .meta({
      description:
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
    })
    .exactOptional(),
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  disruption_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Disruption information identifier(s)' })
    .exactOptional(),
  estimated_departure_utc: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Real-time estimate of departure time and date in ISO 8601 UTC format' })
    .exactOptional(),
  flags: z
    .string()
    .meta({
      description:
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
    })
    .exactOptional(),
  platform_number: z
    .string()
    .meta({
      description:
        'Platform number at stop (metropolitan train only; returns null for other modes)',
    })
    .exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  run_id: z
    .int32()
    .meta({
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    })
    .exactOptional(),
  run_ref: z
    .string()
    .meta({ description: 'Alphanumeric trip/service run identifier' })
    .exactOptional(),
  scheduled_departure_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
    })
    .exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
})

export type V3Departure = z.infer<typeof V3DepartureSchema>

export const V3BulkDeparturesRouteDirectionResponseSchema = z.object({
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  direction_name: z.string().meta({ description: 'Name of direction of travel' }).exactOptional(),
  route_id: z.string().meta({ description: 'Route identifier' }).exactOptional(),
})

export type V3BulkDeparturesRouteDirectionResponse = z.infer<
  typeof V3BulkDeparturesRouteDirectionResponseSchema
>

export const V3BulkDeparturesUpdateResponseSchema = z.object({
  departures: z
    .array(V3DepartureSchema)
    .meta({ description: 'Timetabled and real-time service departures' })
    .exactOptional(),
  requested_route_direction: V3BulkDeparturesRouteDirectionResponseSchema.exactOptional(),
  route_direction: V3BulkDeparturesRouteDirectionResponseSchema.exactOptional(),
  route_direction_status: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'The status of the route direction (changed | unchanged).\r\n            If changed, requests should change the requested_route_direction for the route_direction supplied.',
    })
    .exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
})

export type V3BulkDeparturesUpdateResponse = z.infer<typeof V3BulkDeparturesUpdateResponseSchema>

export const V3VehicleDescriptorSchema = z.object({
  air_conditioned: z
    .boolean()
    .meta({
      description:
        'Indicator if vehicle is air conditioned. May be null. Only available for some tram runs.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Vehicle description such as "6 Car Comeng", "6 Car Xtrapolis", "3 Car Comeng", "6 Car Siemens", "3 Car Siemens". May be null/empty.\r\n            Only available for some metropolitan train runs.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Operator identifier of the vehicle such as "26094". May be null/empty. Only available for some tram and bus runs.',
    })
    .exactOptional(),
  length: z
    .string()
    .meta({ description: 'The length of the vehicle. Applies to CIS - Metro Trains' })
    .exactOptional(),
  low_floor: z
    .boolean()
    .meta({
      description:
        'Indicator if vehicle has a low floor. May be null. Only available for some tram runs.',
    })
    .exactOptional(),
  operator: z
    .string()
    .meta({
      description:
        'Operator name of the vehicle such as "Metro Trains Melbourne", "Yarra Trams", "Ventura Bus Line", "CDC" or "Sita Bus Lines" . May be null/empty.\r\n            Only available for train, tram, v/line and some bus runs.',
    })
    .exactOptional(),
  supplier: z
    .string()
    .meta({ description: 'Supplier of vehicle descriptor data.' })
    .exactOptional(),
})

export type V3VehicleDescriptor = z.infer<typeof V3VehicleDescriptorSchema>

export const V3VehiclePositionSchema = z.object({
  bearing: z
    .number()
    .meta({
      description:
        'Compass bearing of the vehicle when known, clockwise from True North, i.e., 0 is North and 90 is East. May be null.\r\n            Only available for some bus runs.',
    })
    .exactOptional(),
  datetime_utc: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the vehicle position data was supplied.' })
    .exactOptional(),
  direction: z
    .string()
    .meta({ description: 'CIS - Metro Train Vehicle Location Direction' })
    .exactOptional(),
  easting: z
    .number()
    .meta({ description: 'CIS - Metro Train Vehicle Location Easting coordinate' })
    .exactOptional(),
  expiry_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'CIS - Metro Train Vehicle Location data expiry time' })
    .exactOptional(),
  latitude: z
    .number()
    .meta({
      description:
        'Geographic coordinate of latitude of the vehicle when known. May be null.\r\n            Only available for some bus runs.',
    })
    .exactOptional(),
  longitude: z
    .number()
    .meta({
      description:
        'Geographic coordinate of longitude of the vehicle when known. \r\n            Only available for some bus runs.',
    })
    .exactOptional(),
  northing: z
    .number()
    .meta({ description: 'CIS - Metro Train Vehicle Location Northing coordinate' })
    .exactOptional(),
  supplier: z.string().meta({ description: 'Supplier of vehicle position data.' }).exactOptional(),
})

export type V3VehiclePosition = z.infer<typeof V3VehiclePositionSchema>

export const V3RunSchema = z.object({
  destination_name: z.string().meta({ description: 'Name of destination of run' }).exactOptional(),
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  express_stop_count: z
    .int32()
    .meta({
      description:
        'The number of remaining skipped/express stations for the run/service from a stop',
    })
    .exactOptional(),
  final_stop_id: z.int32().meta({ description: 'stop_id of final stop of run' }).exactOptional(),
  geopath: z.array(V2ObjectSchema).meta({ description: 'Geopath of the route' }).exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  run_id: z
    .int32()
    .meta({
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    })
    .exactOptional(),
  run_ref: z
    .string()
    .meta({ description: 'Alphanumeric trip/service run identifier' })
    .exactOptional(),
  run_sequence: z
    .int32()
    .meta({
      description:
        'Chronological sequence of the trip/service run on the route in direction. Order ascendingly by this field to get chronological order (earliest first) of runs with the same route_id and direction_id.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Status of metropolitan train run; returns "scheduled" for other modes' })
    .exactOptional(),
  vehicle_descriptor: V3VehicleDescriptorSchema.exactOptional(),
  vehicle_position: V3VehiclePositionSchema.exactOptional(),
})

export type V3Run = z.infer<typeof V3RunSchema>

export const V3StatusSchema = z.object({
  health: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'API system health status (0=offline, 1=online)' })
    .exactOptional(),
  version: z.string().meta({ description: 'API Version number' }).exactOptional(),
})

export type V3Status = z.infer<typeof V3StatusSchema>

export const V3BulkDeparturesStopResponseSchema = z.object({
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  stop_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_suburb: z.string().meta({ description: 'suburb of stop' }).exactOptional(),
})

export type V3BulkDeparturesStopResponse = z.infer<typeof V3BulkDeparturesStopResponseSchema>

export const V3BulkDeparturesResponseSchema = z.object({
  directions: z
    .array(V3DirectionSchema)
    .meta({ description: 'Directions of travel of route' })
    .exactOptional(),
  disruptions: z
    .record(z.string(), V3DisruptionSchema)
    .meta({ description: 'Disruption information applicable to relevant routes or stops' })
    .exactOptional(),
  responses: z
    .array(V3BulkDeparturesUpdateResponseSchema)
    .meta({
      description:
        'Contains departures for the requested stop and route(s). It includes details as to the route_direction and whether it is still valid.',
    })
    .exactOptional(),
  routes: z
    .array(V2ObjectSchema)
    .meta({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    })
    .exactOptional(),
  runs: z
    .array(V3RunSchema)
    .meta({ description: 'Individual trips/services of a route' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stops: z
    .record(z.string(), V3BulkDeparturesStopResponseSchema)
    .meta({
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    })
    .exactOptional(),
})

export type V3BulkDeparturesResponse = z.infer<typeof V3BulkDeparturesResponseSchema>

export const V3DeparturesBroadParametersSchema = z.object({
  date_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    })
    .exactOptional(),
  direction_id: z
    .int32()
    .meta({
      description:
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
    })
    .exactOptional(),
  expand: z
    .array(
      z.enum([
        'All',
        'Stop',
        'Route',
        'Run',
        'Direction',
        'Disruption',
        'VehicleDescriptor',
        'VehiclePosition',
        'None',
      ]),
    )
    .meta({
      description:
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    })
    .exactOptional(),
  gtfs: z
    .boolean()
    .meta({ description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data' })
    .exactOptional(),
  include_cancelled: z
    .boolean()
    .meta({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    })
    .exactOptional(),
  include_geopath: z
    .boolean()
    .meta({ description: 'Indicates if the route geopath should be returned' })
    .exactOptional(),
  look_backwards: z
    .boolean()
    .meta({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    })
    .exactOptional(),
  max_results: z
    .int32()
    .meta({ description: 'Maximum number of results returned' })
    .exactOptional(),
  platform_numbers: z
    .array(z.int32())
    .meta({ description: 'Filter by platform number at stop' })
    .exactOptional(),
})

export type V3DeparturesBroadParameters = z.infer<typeof V3DeparturesBroadParametersSchema>

export const V3StopModelSchema = z.object({
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  stop_distance: z
    .float32()
    .meta({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    })
    .exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  stop_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_sequence: z
    .int32()
    .meta({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    })
    .exactOptional(),
  stop_suburb: z.string().meta({ description: 'suburb of stop' }).exactOptional(),
})

export type V3StopModel = z.infer<typeof V3StopModelSchema>

export const V3DeparturesResponseSchema = z.object({
  departures: z
    .array(V3DepartureSchema)
    .meta({ description: 'Timetabled and real-time service departures' })
    .exactOptional(),
  directions: z
    .record(z.string(), V3DirectionSchema)
    .meta({ description: 'Directions of travel of route' })
    .exactOptional(),
  disruptions: z
    .record(z.string(), V3DisruptionSchema)
    .meta({ description: 'Disruption information applicable to relevant routes or stops' })
    .exactOptional(),
  routes: z
    .record(z.string(), V2ObjectSchema)
    .meta({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    })
    .exactOptional(),
  runs: z
    .record(z.string(), V3RunSchema)
    .meta({ description: 'Individual trips/services of a route' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stops: z
    .record(z.string(), V3StopModelSchema)
    .meta({
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    })
    .exactOptional(),
})

export type V3DeparturesResponse = z.infer<typeof V3DeparturesResponseSchema>

export const V3DeparturesSpecificParametersSchema = z.object({
  date_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    })
    .exactOptional(),
  direction_id: z
    .int32()
    .meta({
      description:
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
    })
    .exactOptional(),
  expand: z
    .array(
      z.enum([
        'All',
        'Stop',
        'Route',
        'Run',
        'Direction',
        'Disruption',
        'VehicleDescriptor',
        'VehiclePosition',
        'None',
      ]),
    )
    .meta({
      description:
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    })
    .exactOptional(),
  gtfs: z
    .boolean()
    .meta({ description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data' })
    .exactOptional(),
  include_cancelled: z
    .boolean()
    .meta({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    })
    .exactOptional(),
  include_geopath: z
    .boolean()
    .meta({ description: 'Indicates if the route geopath should be returned' })
    .exactOptional(),
  look_backwards: z
    .boolean()
    .meta({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    })
    .exactOptional(),
  max_results: z
    .int32()
    .meta({ description: 'Maximum number of results returned' })
    .exactOptional(),
})

export type V3DeparturesSpecificParameters = z.infer<typeof V3DeparturesSpecificParametersSchema>

export const V3DirectionWithDescriptionSchema = z.object({
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  direction_name: z.string().meta({ description: 'Name of direction of travel' }).exactOptional(),
  route_direction_description: z.string().exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
})

export type V3DirectionWithDescription = z.infer<typeof V3DirectionWithDescriptionSchema>

export const V3DirectionsResponseSchema = z.object({
  directions: z
    .array(V3DirectionWithDescriptionSchema)
    .meta({ description: 'Directions of travel of route' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3DirectionsResponse = z.infer<typeof V3DirectionsResponseSchema>

export const V3DisruptionModeSchema = z.object({
  disruption_mode: z.int32().meta({ description: 'Disruption mode identifier' }).exactOptional(),
  disruption_mode_name: z.string().meta({ description: 'Name of disruption mode' }).exactOptional(),
})

export type V3DisruptionMode = z.infer<typeof V3DisruptionModeSchema>

export const V3DisruptionModesResponseSchema = z.object({
  disruption_modes: z
    .array(V3DisruptionModeSchema)
    .meta({ description: 'Transport mode identifiers' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3DisruptionModesResponse = z.infer<typeof V3DisruptionModesResponseSchema>

export const V3DisruptionResponseSchema = z.object({
  disruption: V3DisruptionSchema.exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3DisruptionResponse = z.infer<typeof V3DisruptionResponseSchema>

export const V3DisruptionsSchema = z.object({
  ferry: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to ferry' })
    .exactOptional(),
  general: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to multiple route_types' })
    .exactOptional(),
  interstate_train: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to interstate train' })
    .exactOptional(),
  metro_bus: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to metropolitan bus' })
    .exactOptional(),
  metro_train: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to metropolitan train' })
    .exactOptional(),
  metro_tram: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to metropolitan tram' })
    .exactOptional(),
  night_bus: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to night bus' })
    .exactOptional(),
  regional_bus: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to regional bus' })
    .exactOptional(),
  regional_coach: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to V/Line coach' })
    .exactOptional(),
  regional_train: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to V/Line train' })
    .exactOptional(),
  school_bus: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to school bus' })
    .exactOptional(),
  skybus: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to skybus' })
    .exactOptional(),
  taxi: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to taxi' })
    .exactOptional(),
  telebus: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Subset of disruption information applicable to telebus services' })
    .exactOptional(),
})

export type V3Disruptions = z.infer<typeof V3DisruptionsSchema>

export const V3DisruptionsResponseSchema = z.object({
  disruptions: V3DisruptionsSchema.exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3DisruptionsResponse = z.infer<typeof V3DisruptionsResponseSchema>

export const V3DynamoDbTimetableSchema = z.object({
  applicable_local_date: z
    .string()
    .meta({ description: 'Formated date string of applicable date', readOnly: true })
    .exactOptional(),
  exists: z
    .boolean()
    .meta({
      description:
        'True if the named table has been created in DynamoDB (i.e. at least one departure record has been loaded),\r\n            or false if there are no records for this date and transport type.',
    })
    .exactOptional(),
  parser_mapping_version: z
    .string()
    .meta({ description: 'Diva Mapping Version used to load Parser into DynamoDB' })
    .exactOptional(),
  parser_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Parser verison' })
    .exactOptional(),
  pt_mapping_version: z
    .string()
    .meta({ description: 'Diva Mapping Version used to load PT into DynamoDB' })
    .exactOptional(),
  pt_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'PT version' })
    .exactOptional(),
  table_name: z
    .string()
    .meta({ description: 'Name of corresponding table in DynamoDB.' })
    .exactOptional(),
  transport_type: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .meta({ description: 'A.k.a. Transport Mode (e.g. Train, Tram, Bus, V/Line, Nightrider)' })
    .exactOptional(),
})

export type V3DynamoDbTimetable = z.infer<typeof V3DynamoDbTimetableSchema>

export const V3DynamoDbTimetablesReponseSchema = z.object({
  status: V3StatusSchema.exactOptional(),
  timetables: z.array(V3DynamoDbTimetableSchema).exactOptional(),
})

export type V3DynamoDbTimetablesReponse = z.infer<typeof V3DynamoDbTimetablesReponseSchema>

export const V3ErrorResponseSchema = z
  .object({
    message: z.string().meta({ description: 'Error message' }).exactOptional(),
    status: V3StatusSchema.exactOptional(),
  })
  .meta({ description: 'An error response' })

export type V3ErrorResponse = z.infer<typeof V3ErrorResponseSchema>

export const V3FareEstimateResponseSchema = z.any()

export type V3FareEstimateResponse = z.infer<typeof V3FareEstimateResponseSchema>

export const V3GenerateDivaMappingResponseSchema = z.object({
  mapping_version: z.string().meta({ readOnly: true }).exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3GenerateDivaMappingResponse = z.infer<typeof V3GenerateDivaMappingResponseSchema>

export const V3OutletSchema = z.object({
  outlet_business: z
    .string()
    .meta({ description: 'The business name of the outlet' })
    .exactOptional(),
  outlet_business_hour_fri: z
    .string()
    .meta({ description: 'The business hours on Friday' })
    .exactOptional(),
  outlet_business_hour_mon: z
    .string()
    .meta({ description: 'The business hours on Monday' })
    .exactOptional(),
  outlet_business_hour_sat: z
    .string()
    .meta({ description: 'The business hours on Saturday' })
    .exactOptional(),
  outlet_business_hour_sun: z
    .string()
    .meta({ description: 'The business hours on Sunday' })
    .exactOptional(),
  outlet_business_hour_thur: z
    .string()
    .meta({ description: 'The business hours on Thursday' })
    .exactOptional(),
  outlet_business_hour_tue: z
    .string()
    .meta({ description: 'The business hours on Tuesday' })
    .exactOptional(),
  outlet_business_hour_wed: z
    .string()
    .meta({ description: 'The business hours on Wednesday' })
    .exactOptional(),
  outlet_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at outlet' })
    .exactOptional(),
  outlet_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at outlet' })
    .exactOptional(),
  outlet_name: z.string().meta({ description: 'The location name of the outlet' }).exactOptional(),
  outlet_notes: z
    .string()
    .meta({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    })
    .exactOptional(),
  outlet_postcode: z.int32().meta({ description: 'The postcode for the outlet' }).exactOptional(),
  outlet_slid_spid: z.string().meta({ description: 'The SLID / SPID' }).exactOptional(),
  outlet_suburb: z
    .string()
    .meta({ description: 'The city/municipality the outlet is in' })
    .exactOptional(),
})

export type V3Outlet = z.infer<typeof V3OutletSchema>

export const V3OutletGeolocationSchema = z.object({
  outlet_business: z
    .string()
    .meta({ description: 'The business name of the outlet' })
    .exactOptional(),
  outlet_business_hour_fri: z
    .string()
    .meta({ description: 'The business hours on Friday' })
    .exactOptional(),
  outlet_business_hour_mon: z
    .string()
    .meta({ description: 'The business hours on Monday' })
    .exactOptional(),
  outlet_business_hour_sat: z
    .string()
    .meta({ description: 'The business hours on Saturday' })
    .exactOptional(),
  outlet_business_hour_sun: z
    .string()
    .meta({ description: 'The business hours on Sunday' })
    .exactOptional(),
  outlet_business_hour_thur: z
    .string()
    .meta({ description: 'The business hours on Thursday' })
    .exactOptional(),
  outlet_business_hour_tue: z
    .string()
    .meta({ description: 'The business hours on Tuesday' })
    .exactOptional(),
  outlet_business_hour_wed: z
    .string()
    .meta({ description: 'The business hours on Wednesday' })
    .exactOptional(),
  outlet_distance: z
    .float32()
    .meta({
      description:
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
    })
    .exactOptional(),
  outlet_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at outlet' })
    .exactOptional(),
  outlet_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at outlet' })
    .exactOptional(),
  outlet_name: z.string().meta({ description: 'The location name of the outlet' }).exactOptional(),
  outlet_notes: z
    .string()
    .meta({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    })
    .exactOptional(),
  outlet_postcode: z.int32().meta({ description: 'The postcode for the outlet' }).exactOptional(),
  outlet_slid_spid: z.string().meta({ description: 'The SLID / SPID' }).exactOptional(),
  outlet_suburb: z
    .string()
    .meta({ description: 'The city/municipality the outlet is in' })
    .exactOptional(),
})

export type V3OutletGeolocation = z.infer<typeof V3OutletGeolocationSchema>

export const V3OutletGeolocationParametersSchema = z.object({
  max_distance: z
    .number()
    .meta({
      description:
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters (default = 300)',
    })
    .exactOptional(),
  max_results: z
    .int32()
    .meta({ description: 'Maximum number of results returned (default = 30)' })
    .exactOptional(),
})

export type V3OutletGeolocationParameters = z.infer<typeof V3OutletGeolocationParametersSchema>

export const V3OutletGeolocationResponseSchema = z.object({
  outlets: z
    .array(V3OutletGeolocationSchema)
    .meta({ description: 'myki ticket outlets' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3OutletGeolocationResponse = z.infer<typeof V3OutletGeolocationResponseSchema>

export const V3OutletParametersSchema = z.object({
  max_results: z
    .int32()
    .meta({ description: 'Maximum number of results returned (default = 30)' })
    .exactOptional(),
})

export type V3OutletParameters = z.infer<typeof V3OutletParametersSchema>

export const V3OutletResponseSchema = z.object({
  outlets: z.array(V3OutletSchema).meta({ description: 'myki ticket outlets' }).exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3OutletResponse = z.infer<typeof V3OutletResponseSchema>

export const V3PatternDepartureSchema = z.object({
  at_platform: z
    .boolean()
    .meta({
      description:
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
    })
    .exactOptional(),
  departure_sequence: z
    .int32()
    .meta({
      description:
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
    })
    .exactOptional(),
  direction_id: z.int32().meta({ description: 'Direction of travel identifier' }).exactOptional(),
  disruption_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Disruption information identifier(s)' })
    .exactOptional(),
  estimated_departure_utc: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Real-time estimate of departure time and date in ISO 8601 UTC format' })
    .exactOptional(),
  flags: z
    .string()
    .meta({
      description:
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
    })
    .exactOptional(),
  platform_number: z
    .string()
    .meta({
      description:
        'Platform number at stop (metropolitan train only; returns null for other modes)',
    })
    .exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  run_id: z
    .int32()
    .meta({
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    })
    .exactOptional(),
  run_ref: z
    .string()
    .meta({ description: 'Alphanumeric trip/service run identifier' })
    .exactOptional(),
  scheduled_departure_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
    })
    .exactOptional(),
  skipped_stops: z
    .array(V3StopModelSchema)
    .meta({ description: 'The stops to be skipped following the current departure in order.' })
    .exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
})

export type V3PatternDeparture = z.infer<typeof V3PatternDepartureSchema>

export const V3ResultOutletSchema = z.object({
  outlet_business: z
    .string()
    .meta({ description: 'The business name of the outlet' })
    .exactOptional(),
  outlet_business_hour_fri: z
    .string()
    .meta({ description: 'The business hours on Friday' })
    .exactOptional(),
  outlet_business_hour_mon: z
    .string()
    .meta({ description: 'The business hours on Monday' })
    .exactOptional(),
  outlet_business_hour_sat: z
    .string()
    .meta({ description: 'The business hours on Saturday' })
    .exactOptional(),
  outlet_business_hour_sun: z
    .string()
    .meta({ description: 'The business hours on Sunday' })
    .exactOptional(),
  outlet_business_hour_thur: z
    .string()
    .meta({ description: 'The business hours on Thursday' })
    .exactOptional(),
  outlet_business_hour_tue: z
    .string()
    .meta({ description: 'The business hours on Tuesday' })
    .exactOptional(),
  outlet_business_hour_wed: z
    .string()
    .meta({ description: 'The business hours on Wednesday' })
    .exactOptional(),
  outlet_distance: z
    .float32()
    .meta({
      description:
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
    })
    .exactOptional(),
  outlet_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at outlet' })
    .exactOptional(),
  outlet_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at outlet' })
    .exactOptional(),
  outlet_name: z.string().meta({ description: 'The location name of the outlet' }).exactOptional(),
  outlet_notes: z
    .string()
    .meta({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    })
    .exactOptional(),
  outlet_postcode: z.int32().meta({ description: 'The postcode for the outlet' }).exactOptional(),
  outlet_slid_spid: z.string().meta({ description: 'The SLID / SPID' }).exactOptional(),
  outlet_suburb: z
    .string()
    .meta({ description: 'The city/municipality the outlet is in' })
    .exactOptional(),
})

export type V3ResultOutlet = z.infer<typeof V3ResultOutletSchema>

export const V3RouteServiceStatusSchema = z.object({
  description: z.string().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type V3RouteServiceStatus = z.infer<typeof V3RouteServiceStatusSchema>

export const V3ResultRouteSchema = z.object({
  route_gtfs_id: z.string().meta({ description: 'GTFS Identifer of the route' }).exactOptional(),
  route_id: z.int32().meta({ description: 'Route identifier' }).exactOptional(),
  route_name: z.string().meta({ description: 'Name of route' }).exactOptional(),
  route_number: z
    .string()
    .meta({ description: 'Route number presented to public (nb. not route_id)' })
    .exactOptional(),
  route_service_status: V3RouteServiceStatusSchema.exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
})

export type V3ResultRoute = z.infer<typeof V3ResultRouteSchema>

export const V3ResultStopSchema = z.object({
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  routes: z
    .array(V3ResultRouteSchema)
    .meta({ description: 'List of routes travelling through the stop' })
    .exactOptional(),
  stop_distance: z
    .float32()
    .meta({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    })
    .exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  stop_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_sequence: z
    .int32()
    .meta({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    })
    .exactOptional(),
  stop_suburb: z.string().meta({ description: 'suburb of stop' }).exactOptional(),
})

export type V3ResultStop = z.infer<typeof V3ResultStopSchema>

export const V3RouteDeparturesSpecificParametersSchema = z.object({
  date_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    })
    .exactOptional(),
  expand: z
    .array(
      z.enum([
        'All',
        'Stop',
        'Route',
        'Run',
        'Direction',
        'Disruption',
        'VehicleDescriptor',
        'VehiclePosition',
        'None',
      ]),
    )
    .meta({
      description:
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    })
    .exactOptional(),
  include_cancelled: z
    .boolean()
    .meta({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    })
    .exactOptional(),
  include_geopath: z
    .boolean()
    .meta({ description: 'Indicates if the route geopath should be returned' })
    .exactOptional(),
  look_backwards: z
    .boolean()
    .meta({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    })
    .exactOptional(),
  max_results: z
    .int32()
    .meta({ description: 'Maximum number of results returned' })
    .exactOptional(),
  scheduled_timetables: z
    .boolean()
    .meta({
      description:
        'When set to true, all timetable information returned by Chronos will be sourced from the scheduled timetables,\r\n            while when set to false (default state), the operational timetables will be used where available.',
    })
    .exactOptional(),
  train_scheduled_timetables: z
    .boolean()
    .meta({ description: 'DEPRECATED - use `scheduled_timetables` instead' })
    .exactOptional(),
})

export type V3RouteDeparturesSpecificParameters = z.infer<
  typeof V3RouteDeparturesSpecificParametersSchema
>

export const V3RouteResponseSchema = z.object({
  route: V2ObjectSchema.exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3RouteResponse = z.infer<typeof V3RouteResponseSchema>

export const V3RouteTypeSchema = z.object({
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  route_type_name: z.string().meta({ description: 'Name of transport mode' }).exactOptional(),
})

export type V3RouteType = z.infer<typeof V3RouteTypeSchema>

export const V3RouteTypesResponseSchema = z.object({
  route_types: z
    .array(V3RouteTypeSchema)
    .meta({ description: 'Transport mode identifiers' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3RouteTypesResponse = z.infer<typeof V3RouteTypesResponseSchema>

export const V3RunResponseSchema = z.object({
  run: V3RunSchema.exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3RunResponse = z.infer<typeof V3RunResponseSchema>

export const V3RunsResponseSchema = z.object({
  runs: z
    .array(V3RunSchema)
    .meta({ description: 'Individual trips/services of a route' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3RunsResponse = z.infer<typeof V3RunsResponseSchema>

export const V3SearchParametersSchema = z.object({
  include_addresses: z
    .boolean()
    .meta({ description: 'Placeholder for future development; currently unavailable' })
    .exactOptional(),
  include_outlets: z
    .boolean()
    .meta({ description: 'Indicates if outlets will be returned in response (default = true)' })
    .exactOptional(),
  latitude: z
    .float32()
    .meta({ description: 'Filter by geographic coordinate of latitude' })
    .exactOptional(),
  longitude: z
    .float32()
    .meta({ description: 'Filter by geographic coordinate of longitude' })
    .exactOptional(),
  match_route_by_suburb: z
    .boolean()
    .meta({
      description:
        'Indicates whether to find routes by suburbs in the search term (default = true)',
    })
    .exactOptional(),
  match_stop_by_gtfs_stop_id: z
    .boolean()
    .meta({
      description:
        'Indicates whether to search for stops according to a metlink stop ID (default = false)',
    })
    .exactOptional(),
  match_stop_by_suburb: z
    .boolean()
    .meta({
      description: 'Indicates whether to find stops by suburbs in the search term (default = true)',
    })
    .exactOptional(),
  max_distance: z
    .float32()
    .meta({
      description:
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters',
    })
    .exactOptional(),
  route_types: z
    .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
    .meta({
      description:
        'Filter by route_type; values returned via RouteTypes API (note: stops and routes are ordered by route_types specified)',
    })
    .exactOptional(),
})

export type V3SearchParameters = z.infer<typeof V3SearchParametersSchema>

export const V3SearchResultSchema = z.object({
  outlets: z
    .array(V3ResultOutletSchema)
    .meta({ description: 'myki ticket outlets' })
    .exactOptional(),
  routes: z
    .array(V3ResultRouteSchema)
    .meta({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stops: z
    .array(V3ResultStopSchema)
    .meta({
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    })
    .exactOptional(),
})

export type V3SearchResult = z.infer<typeof V3SearchResultSchema>

export const V3SiriReferenceDataDetailSchema = z.object({
  direction_id: z.int32().exactOptional(),
  route_id: z.int32().exactOptional(),
  route_number_short: z.string().meta({ description: 'Route number' }).exactOptional(),
  route_type: z.int32().exactOptional(),
  tracking_supplier_id: z
    .int32()
    .meta({ description: 'Authority (Upstream SIRI provider) of a route and direction' })
    .exactOptional(),
})

export type V3SiriReferenceDataDetail = z.infer<typeof V3SiriReferenceDataDetailSchema>

export const V3SiriStopsRefsDictionarySchema = z.object({
  stop_point_refs: z
    .record(z.string(), V3SiriReferenceDataDetailSchema)
    .meta({ readOnly: true })
    .exactOptional(),
  unmatched_stop_point_refs: z
    .record(z.string(), z.string())
    .meta({ readOnly: true })
    .exactOptional(),
})

export type V3SiriStopsRefsDictionary = z.infer<typeof V3SiriStopsRefsDictionarySchema>

export const V3SiriDirectionRefsDictionarySchema = z.object({
  direction_refs: z
    .record(z.string(), V3SiriStopsRefsDictionarySchema)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type V3SiriDirectionRefsDictionary = z.infer<typeof V3SiriDirectionRefsDictionarySchema>

export const V3SiriDownstreamSubscriptionTopicSchema = z.object({
  direction_ref: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(5),
      z.literal(10),
      z.literal(16),
      z.literal(32),
      z.literal(65),
      z.literal(130),
    ])
    .exactOptional(),
  line_ref: z.string().exactOptional(),
  route_type: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .exactOptional(),
})

export type V3SiriDownstreamSubscriptionTopic = z.infer<
  typeof V3SiriDownstreamSubscriptionTopicSchema
>

export const V3SiriDownstreamSubscriptionSchema = z.object({
  consumer_address: z.string().exactOptional(),
  initial_termination_time: z.iso.datetime({ offset: true }).exactOptional(),
  message_type: z.union([z.literal(0), z.literal(1)]).exactOptional(),
  preview_interval: z.string().exactOptional(),
  siri_format: z.union([z.literal(0), z.literal(1)]).exactOptional(),
  siri_version: z
    .string()
    .regex(/1.3|2.0/)
    .exactOptional(),
  subscriber_ref: z.string().exactOptional(),
  subscription_ref: z.string().exactOptional(),
  topics: z.array(V3SiriDownstreamSubscriptionTopicSchema).exactOptional(),
  validity_period_end: z.iso.datetime({ offset: true }).exactOptional(),
  validity_period_start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type V3SiriDownstreamSubscription = z.infer<typeof V3SiriDownstreamSubscriptionSchema>

export const V3SiriDownstreamSubscriptionDeleteRequestSchema = z.object({
  subscriber_ref: z.string().meta({ description: 'Siri Subscriber Ref' }),
  subscription_ref: z
    .array(z.string())
    .meta({
      description:
        'Siri Subscription Reference(s) - Unique to a Subscriber Ref.\r\n            If `null`, then all subscriptions will be terminated for the referenced Subscriber.',
    })
    .exactOptional(),
})

export type V3SiriDownstreamSubscriptionDeleteRequest = z.infer<
  typeof V3SiriDownstreamSubscriptionDeleteRequestSchema
>

export const V3SiriDownstreamSubscriptionResponseSchema = z.object({
  valid_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The Data Horizon of Chronos' })
    .exactOptional(),
})

export type V3SiriDownstreamSubscriptionResponse = z.infer<
  typeof V3SiriDownstreamSubscriptionResponseSchema
>

export const V3SiriSubscriptionTopicSchema = z.object({
  direction_ref: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(5),
      z.literal(10),
      z.literal(16),
      z.literal(32),
      z.literal(65),
      z.literal(130),
    ])
    .meta({
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    })
    .exactOptional(),
  line_ref: z.string().meta({ description: 'Siri LineRef' }),
  route_type: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
    .meta({ description: 'Route Type eg. 0 (Train) 1 (Tram) 2 (Bus) 3 (Vline) 4 (NightRider)' }),
})

export type V3SiriSubscriptionTopic = z.infer<typeof V3SiriSubscriptionTopicSchema>

export const V3SiriEstimatedTimetableSubscriptionRequestSchema = z.object({
  consumer_address: z
    .string()
    .meta({
      description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
    }),
  initial_termination_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Siri Initial Termination Time - Expiry of the subscription' }),
  preview_interval: z.string().meta({ description: 'Siri Preview Interval' }),
  siri_format: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: "Siri Message Format 'xml' or 'json'" }),
  siri_version: z
    .string()
    .regex(/1.3|2.0/)
    .meta({ description: "Siri Message Version '1.3' or '2.0'" }),
  subscriber_ref: z.string().meta({ description: 'Siri Subscriber Ref' }),
  subscription_ref: z
    .string()
    .meta({ description: 'Siri Subscription Ref - Unique to a Subscriber Ref' }),
  topics: z.array(V3SiriSubscriptionTopicSchema),
})

export type V3SiriEstimatedTimetableSubscriptionRequest = z.infer<
  typeof V3SiriEstimatedTimetableSubscriptionRequestSchema
>

export const V3SiriLineRefSchema = z.object({
  direction_ref: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(5),
      z.literal(10),
      z.literal(16),
      z.literal(32),
      z.literal(65),
      z.literal(130),
    ])
    .meta({
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    })
    .exactOptional(),
  line_ref: z.string().meta({ description: 'Siri LineRef' }),
})

export type V3SiriLineRef = z.infer<typeof V3SiriLineRefSchema>

export const V3SiriLineRefDirectionRefStopPointRefSchema = z.object({
  direction_ref: z
    .union([
      z.literal(1),
      z.literal(2),
      z.literal(5),
      z.literal(10),
      z.literal(16),
      z.literal(32),
      z.literal(65),
      z.literal(130),
    ])
    .meta({
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    }),
  line_ref: z.string().meta({ description: 'Siri LineRef' }),
  stop_point_ref: z.int32().meta({ description: 'Siri StopPointRef' }),
})

export type V3SiriLineRefDirectionRefStopPointRef = z.infer<
  typeof V3SiriLineRefDirectionRefStopPointRefSchema
>

export const V3SiriLineRefDirectionRefsDictionarySchema = z.object({
  direction_refs: z.record(z.string(), z.array(V3SiriReferenceDataDetailSchema)).exactOptional(),
  unmatched_direction_refs: z.record(z.string(), z.string()).exactOptional(),
})

export type V3SiriLineRefDirectionRefsDictionary = z.infer<
  typeof V3SiriLineRefDirectionRefsDictionarySchema
>

export const V3SiriLineRefMappingsResponseSchema = z.object({
  line_refs: z.record(z.string(), V3SiriLineRefDirectionRefsDictionarySchema).exactOptional(),
  mapping_version: z.string().meta({ readOnly: true }).exactOptional(),
  status: V3StatusSchema.exactOptional(),
})

export type V3SiriLineRefMappingsResponse = z.infer<typeof V3SiriLineRefMappingsResponseSchema>

export const V3SiriLineRefsRequestSchema = z.object({
  line_refs: z.array(V3SiriLineRefSchema).exactOptional(),
  mapping_version: z
    .string()
    .meta({
      description:
        'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
    }),
})

export type V3SiriLineRefsRequest = z.infer<typeof V3SiriLineRefsRequestSchema>

export const V3SiriProductionTimetableSubscriptionRequestSchema = z.object({
  consumer_address: z
    .string()
    .meta({
      description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
    }),
  end_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Siri End Time of the Validity Period' }),
  initial_termination_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Siri Initial Termination Time - Expiry of the subscription' }),
  siri_format: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: "Siri Message Format 'xml' or 'json'" }),
  siri_version: z
    .string()
    .regex(/1.3|2.0/)
    .meta({ description: "Siri Message Version '1.3' or '2.0'" }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Siri Start Time of the Validity Period' }),
  subscriber_ref: z.string().meta({ description: 'Siri Subscriber Ref' }),
  subscription_ref: z
    .string()
    .meta({ description: 'Siri Subscription Ref - Unique to a Subscriber Ref' }),
  topics: z.array(V3SiriSubscriptionTopicSchema),
})

export type V3SiriProductionTimetableSubscriptionRequest = z.infer<
  typeof V3SiriProductionTimetableSubscriptionRequestSchema
>

export const V3StopPointSchema = z.object({ stop_id: z.int32().exactOptional() })

export type V3StopPoint = z.infer<typeof V3StopPointSchema>

export const V3SiriReferenceDataMappingsResponseSchema = z.object({
  line_refs: z
    .record(z.string(), V3SiriDirectionRefsDictionarySchema)
    .meta({ description: 'SIRI LineRef', readOnly: true })
    .exactOptional(),
  mapping_version: z.string().meta({ readOnly: true }).exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stop_point_refs: z.record(z.string(), V3StopPointSchema).meta({ readOnly: true }).exactOptional(),
})

export type V3SiriReferenceDataMappingsResponse = z.infer<
  typeof V3SiriReferenceDataMappingsResponseSchema
>

export const V3SiriReferenceDataRequestSchema = z.object({
  date_utc: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    })
    .exactOptional(),
  line_refs: z.array(V3SiriLineRefDirectionRefStopPointRefSchema),
  mapping_version: z
    .string()
    .meta({
      description:
        'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
    }),
  stop_point_refs: z.array(z.int32()).meta({ description: 'Siri StopPointRef' }).exactOptional(),
})

export type V3SiriReferenceDataRequest = z.infer<typeof V3SiriReferenceDataRequestSchema>

export const V3StopAccessibilityWheelchairSchema = z.object({
  accessible_ramp: z.boolean().exactOptional(),
  low_ticket_counter: z
    .boolean()
    .meta({
      description:
        'Indicates if there is at least one low ticket counter at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    })
    .exactOptional(),
  manouvering: z
    .boolean()
    .meta({
      description:
        'Indicates if there is a space for mobility device to board on or off a transport mode',
    })
    .exactOptional(),
  parking: z
    .boolean()
    .meta({
      description:
        'Indicates if there is at least one accessible parking spot at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    })
    .exactOptional(),
  raised_platform: z
    .boolean()
    .meta({ description: 'Indicates if there is a raised platform to board a train' })
    .exactOptional(),
  raised_platform_shelther: z
    .boolean()
    .meta({ description: 'Indicates if there is shelter near the raised platform' })
    .exactOptional(),
  ramp: z
    .boolean()
    .meta({ description: 'Indicates if there are ramps (&lt;1:14) at the stop/platform' })
    .exactOptional(),
  secondary_path: z
    .boolean()
    .meta({ description: 'Indicates if there is a path beyond the stop which is accessible' })
    .exactOptional(),
  steep_ramp: z
    .boolean()
    .meta({ description: 'Indicates if there are ramps (&gt;1:14) at the stop/platform' })
    .exactOptional(),
  telephone: z
    .boolean()
    .meta({
      description:
        'Indicates if there is at least one accessible telephone at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    })
    .exactOptional(),
  toilet: z
    .boolean()
    .meta({
      description:
        'Indicates if there is at least one accessible toilet at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    })
    .exactOptional(),
})

export type V3StopAccessibilityWheelchair = z.infer<typeof V3StopAccessibilityWheelchairSchema>

export const V3StopAccessibilitySchema = z.object({
  audio_customer_information: z
    .boolean()
    .meta({
      description:
        'Indicates if there is at least one audio customer information at the stop/platform',
    })
    .exactOptional(),
  escalator: z
    .boolean()
    .meta({
      description:
        'Indicates if there is at least one accessible escalator at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    })
    .exactOptional(),
  hearing_loop: z
    .boolean()
    .meta({ description: 'Indicates if there is a hearing loop facility at the stop/platform' })
    .exactOptional(),
  lift: z
    .boolean()
    .meta({ description: 'Indicates if there is an elevator at the stop/platform' })
    .exactOptional(),
  lighting: z
    .boolean()
    .meta({ description: 'Indicates if there is lighting at the stop' })
    .exactOptional(),
  platform_number: z
    .int32()
    .meta({
      description:
        'Indicates the platform number for xivic information (Platform 0 indicates general stop facilities)',
    })
    .exactOptional(),
  stairs: z
    .boolean()
    .meta({ description: 'Indicates if there are stairs available in the stop' })
    .exactOptional(),
  stop_accessible: z
    .boolean()
    .meta({ description: 'Indicates if the stop is accessible' })
    .exactOptional(),
  tactile_ground_surface_indicator: z
    .boolean()
    .meta({
      description:
        'Indicates if there are tactile tiles (also known as tactile ground surface indicators, or TGSIs) at the stop',
    })
    .exactOptional(),
  waiting_room: z
    .boolean()
    .meta({ description: 'Indicates if there is a general waiting area at the stop' })
    .exactOptional(),
  wheelchair: V3StopAccessibilityWheelchairSchema.exactOptional(),
})

export type V3StopAccessibility = z.infer<typeof V3StopAccessibilitySchema>

export const V3StopAmenityDetailsSchema = z.object({
  car_parking: z
    .string()
    .meta({ description: 'The number of free car parking spots at the stop' })
    .exactOptional(),
  cctv: z
    .boolean()
    .meta({
      description:
        'Indicates if there are CCTV (i.e. closed circuit television) cameras at the stop',
    })
    .exactOptional(),
  taxi_rank: z
    .boolean()
    .meta({ description: 'Indicates if there is a taxi rank at or near the stop' })
    .exactOptional(),
  toilet: z
    .boolean()
    .meta({ description: 'Indicates if there is a public toilet at or near the stop' })
    .exactOptional(),
})

export type V3StopAmenityDetails = z.infer<typeof V3StopAmenityDetailsSchema>

export const V3StopBasicSchema = z.object({
  stop_id: z.int32().exactOptional(),
  stop_name: z.string().exactOptional(),
})

export type V3StopBasic = z.infer<typeof V3StopBasicSchema>

export const V3StopGpsSchema = z.object({
  latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
})

export type V3StopGps = z.infer<typeof V3StopGpsSchema>

export const V3StopLocationSchema = z.object({ gps: V3StopGpsSchema.exactOptional() })

export type V3StopLocation = z.infer<typeof V3StopLocationSchema>

export const V3StopStaffingSchema = z.object({
  fri_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  fri_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  fri_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  fri_pm_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  mon_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  mon_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  mon_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  mon_pm_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  ph_additional_text: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  ph_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  ph_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sat_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sat_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sat_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sat_pm_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sun_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sun_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sun_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  sun_pm_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  thu_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  thu_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  thu_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  thu_pm_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  tue_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  tue_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  tue_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  tue_pm_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  wed_am_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  wed_am_to: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  wed_pm_To: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
  wed_pm_from: z.string().meta({ description: 'Stop staffing hours' }).exactOptional(),
})

export type V3StopStaffing = z.infer<typeof V3StopStaffingSchema>

export const V3StopDetailsSchema = z.object({
  disruption_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Disruption information identifier(s)' })
    .exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  routes: z
    .array(V2ObjectSchema)
    .meta({ description: 'Routes travelling through the stop' })
    .exactOptional(),
  station_description: z
    .string()
    .meta({
      description: 'The definition applicable to the station_type; returns null for V/Line train',
    })
    .exactOptional(),
  station_type: z
    .string()
    .meta({
      description:
        'Type of metropolitan train station (i.e. "Premium", "Host" or "Unstaffed" station); returns null for V/Line train',
    })
    .exactOptional(),
  stop_accessibility: V3StopAccessibilitySchema.exactOptional(),
  stop_amenities: V3StopAmenityDetailsSchema.exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_location: V3StopLocationSchema.exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_staffing: V3StopStaffingSchema.exactOptional(),
})

export type V3StopDetails = z.infer<typeof V3StopDetailsSchema>

export const V3StopGeosearchSchema = z.object({
  disruption_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Disruption information identifier(s)' })
    .exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  routes: z
    .array(V2ObjectSchema)
    .meta({ description: 'List of routes travelling through the stop' })
    .exactOptional(),
  stop_distance: z
    .float32()
    .meta({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    })
    .exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  stop_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_sequence: z
    .int32()
    .meta({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    })
    .exactOptional(),
  stop_suburb: z.string().meta({ description: 'suburb of stop' }).exactOptional(),
})

export type V3StopGeosearch = z.infer<typeof V3StopGeosearchSchema>

export const V3StopTicketSchema = z.object({
  is_free_fare_zone: z
    .boolean()
    .meta({ description: 'Indicates whether the stop is inside the free fare zone' })
    .exactOptional(),
  ticket_checks: z.boolean().exactOptional(),
  ticket_machine: z.boolean().exactOptional(),
  ticket_type: z
    .string()
    .meta({ description: 'Indicates the ticket type for the stop (myki, paper or both)' })
    .exactOptional(),
  ticket_zones: z.array(z.int32()).exactOptional(),
  vline_reservation: z.boolean().exactOptional(),
  zone: z.string().meta({ description: 'Description of the zone' }).exactOptional(),
})

export type V3StopTicket = z.infer<typeof V3StopTicketSchema>

export const V3StopOnRouteSchema = z.object({
  disruption_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Disruption information identifier(s)' })
    .exactOptional(),
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  stop_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_sequence: z
    .int32()
    .meta({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    })
    .exactOptional(),
  stop_suburb: z.string().meta({ description: 'suburb of stop' }).exactOptional(),
  stop_ticket: V3StopTicketSchema.exactOptional(),
})

export type V3StopOnRoute = z.infer<typeof V3StopOnRouteSchema>

export const V3StopResponseSchema = z.object({
  disruptions: z
    .record(z.string(), V3DisruptionSchema)
    .meta({ description: 'Disruption information applicable to relevant routes or stops' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stop: V3StopDetailsSchema.exactOptional(),
})

export type V3StopResponse = z.infer<typeof V3StopResponseSchema>

export const V3StoppingPatternStopSchema = z.object({
  route_type: z.int32().meta({ description: 'Transport mode identifier' }).exactOptional(),
  stop_distance: z
    .float32()
    .meta({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    })
    .exactOptional(),
  stop_id: z.int32().meta({ description: 'Stop identifier' }).exactOptional(),
  stop_landmark: z.string().meta({ description: 'Landmark in proximity of stop' }).exactOptional(),
  stop_latitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of latitude at stop' })
    .exactOptional(),
  stop_longitude: z
    .float32()
    .meta({ description: 'Geographic coordinate of longitude at stop' })
    .exactOptional(),
  stop_name: z.string().meta({ description: 'Name of stop' }).exactOptional(),
  stop_sequence: z
    .int32()
    .meta({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    })
    .exactOptional(),
  stop_suburb: z.string().meta({ description: 'suburb of stop' }).exactOptional(),
  stop_ticket: V3StopTicketSchema.exactOptional(),
})

export type V3StoppingPatternStop = z.infer<typeof V3StoppingPatternStopSchema>

export const V3StoppingPatternSchema = z.object({
  departures: z
    .array(V3PatternDepartureSchema)
    .meta({ description: 'Timetabled and real-time service departures' })
    .exactOptional(),
  directions: z
    .record(z.string(), V3DirectionSchema)
    .meta({ description: 'Directions of travel of route' })
    .exactOptional(),
  disruptions: z
    .array(V3DisruptionSchema)
    .meta({ description: 'Disruption information applicable to relevant routes or stops' })
    .exactOptional(),
  routes: z
    .record(z.string(), V2ObjectSchema)
    .meta({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    })
    .exactOptional(),
  runs: z
    .record(z.string(), V3RunSchema)
    .meta({ description: 'Individual trips/services of a route' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stops: z
    .record(z.string(), V3StoppingPatternStopSchema)
    .meta({
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    })
    .exactOptional(),
})

export type V3StoppingPattern = z.infer<typeof V3StoppingPatternSchema>

export const V3StopsByDistanceResponseSchema = z.object({
  disruptions: z
    .record(z.string(), V3DisruptionSchema)
    .meta({ description: 'Disruption information applicable to relevant routes or stops' })
    .exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stops: z
    .array(V3StopGeosearchSchema)
    .meta({
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    })
    .exactOptional(),
})

export type V3StopsByDistanceResponse = z.infer<typeof V3StopsByDistanceResponseSchema>

export const V3StopsOnRouteResponseSchema = z.object({
  disruptions: z
    .record(z.string(), V3DisruptionSchema)
    .meta({ description: 'Disruption information applicable to relevant routes or stops' })
    .exactOptional(),
  geopath: z.array(V2ObjectSchema).meta({ description: 'GeoPath for the route' }).exactOptional(),
  status: V3StatusSchema.exactOptional(),
  stops: z
    .array(V3StopOnRouteSchema)
    .meta({
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    })
    .exactOptional(),
})

export type V3StopsOnRouteResponse = z.infer<typeof V3StopsOnRouteResponseSchema>

export const getV3DeparturesRouteTypeRouteTypeStopStopIdHandler = defineHandler({
  param: z.object({
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
    stop_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    platform_numbers: z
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
    direction_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    gtfs: z.stringbool().exactOptional(),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    include_cancelled: z.stringbool().exactOptional(),
    look_backwards: z.stringbool().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'All',
            'Stop',
            'Route',
            'Run',
            'Direction',
            'Disruption',
            'VehicleDescriptor',
            'VehiclePosition',
            'None',
          ]),
        ),
      )
      .exactOptional(),
    include_geopath: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DeparturesResponseSchema,
})

export const getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdHandler = defineHandler({
  param: z.object({
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
    stop_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    route_id: z.string(),
  }),
  query: z.object({
    direction_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    gtfs: z.stringbool().exactOptional(),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    include_cancelled: z.stringbool().exactOptional(),
    look_backwards: z.stringbool().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'All',
            'Stop',
            'Route',
            'Run',
            'Direction',
            'Disruption',
            'VehicleDescriptor',
            'VehiclePosition',
            'None',
          ]),
        ),
      )
      .exactOptional(),
    include_geopath: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DeparturesResponseSchema,
})

export const getV3DirectionsRouteRouteIdHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DirectionsResponseSchema,
})

export const getV3DirectionsDirectionIdHandler = defineHandler({
  param: z.object({
    direction_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DirectionsResponseSchema,
})

export const getV3DirectionsDirectionIdRouteTypeRouteTypeHandler = defineHandler({
  param: z.object({
    direction_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
  }),
  query: z.object({
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DirectionsResponseSchema,
})

export const getV3DisruptionsHandler = defineHandler({
  query: z.object({
    route_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          ),
        ),
      )
      .exactOptional(),
    disruption_modes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
              z.literal(100),
            ]),
          ),
        ),
      )
      .exactOptional(),
    disruption_status: z.enum(['current', 'planned']).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsModesHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DisruptionModesResponseSchema,
})

export const getV3DisruptionsRouteRouteIdHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    disruption_status: z.enum(['current', 'planned']).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsRouteRouteIdStopStopIdHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    stop_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    disruption_status: z.enum(['current', 'planned']).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsStopStopIdHandler = defineHandler({
  param: z.object({
    stop_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    disruption_status: z.enum(['current', 'planned']).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsDisruptionIdHandler = defineHandler({
  param: z.object({ disruption_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3DisruptionResponseSchema,
})

export const getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneHandler = defineHandler({
  param: z.object({
    minZone: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    maxZone: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    journey_touch_on_utc: z.iso.datetime({ offset: true }).exactOptional(),
    journey_touch_off_utc: z.iso.datetime({ offset: true }).exactOptional(),
    is_journey_in_free_tram_zone: z.stringbool().exactOptional(),
    travelled_route_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          ),
        ),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3FareEstimateResponseSchema,
})

export const getV3OutletsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3OutletResponseSchema,
})

export const getV3OutletsLocationLatitudeLongitudeHandler = defineHandler({
  param: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
  }),
  query: z.object({
    max_distance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3OutletGeolocationResponseSchema,
})

export const getV3PatternRunRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: z.object({
    run_ref: z.string(),
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
  }),
  query: z.object({
    expand: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.enum([
          'All',
          'Stop',
          'Route',
          'Run',
          'Direction',
          'Disruption',
          'VehicleDescriptor',
          'VehiclePosition',
          'None',
        ]),
      ),
    ),
    stop_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    include_skipped_stops: z.stringbool().exactOptional(),
    include_geopath: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3StoppingPatternSchema,
})

export const getV3RouteTypesHandler = defineHandler({
  query: z.object({
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RouteTypesResponseSchema,
})

export const getV3RoutesHandler = defineHandler({
  query: z.object({
    route_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          ),
        ),
      )
      .exactOptional(),
    route_name: z.string().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RouteResponseSchema,
})

export const getV3RoutesRouteIdHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    include_geopath: z.stringbool().exactOptional(),
    geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RouteResponseSchema,
})

export const getV3RunsRouteRouteIdHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
      )
      .exactOptional(),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RunsResponseSchema,
})

export const getV3RunsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
  }),
  query: z.object({
    expand: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
    ),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RunsResponseSchema,
})

export const getV3RunsRunRefHandler = defineHandler({
  param: z.object({ run_ref: z.string() }),
  query: z.object({
    expand: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
    ),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    include_geopath: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RunsResponseSchema,
})

export const getV3RunsRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: z.object({
    run_ref: z.string(),
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
  }),
  query: z.object({
    expand: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
    ),
    date_utc: z.iso.datetime({ offset: true }).exactOptional(),
    include_geopath: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3RunResponseSchema,
})

export const getV3SearchSearchTermHandler = defineHandler({
  param: z.object({ search_term: z.string() }),
  query: z.object({
    route_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          ),
        ),
      )
      .exactOptional(),
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    max_distance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    include_addresses: z.stringbool().exactOptional(),
    include_outlets: z.stringbool().exactOptional(),
    match_stop_by_suburb: z.stringbool().exactOptional(),
    match_route_by_suburb: z.stringbool().exactOptional(),
    match_stop_by_gtfs_stop_id: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3SearchResultSchema,
})

export const getV3StopsLocationLatitudeLongitudeHandler = defineHandler({
  param: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
  }),
  query: z.object({
    route_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          ),
        ),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max_distance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    stop_disruptions: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3StopsByDistanceResponseSchema,
})

export const getV3StopsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: z.object({
    route_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
  }),
  query: z.object({
    direction_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    stop_disruptions: z.stringbool().exactOptional(),
    include_geopath: z.stringbool().exactOptional(),
    geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3StopsOnRouteResponseSchema,
})

export const getV3StopsStopIdRouteTypeRouteTypeHandler = defineHandler({
  param: z.object({
    stop_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    route_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    ),
  }),
  query: z.object({
    stop_location: z.stringbool().exactOptional(),
    stop_amenities: z.stringbool().exactOptional(),
    stop_accessibility: z.stringbool().exactOptional(),
    stop_contact: z.stringbool().exactOptional(),
    stop_ticket: z.stringbool().exactOptional(),
    gtfs: z.stringbool().exactOptional(),
    stop_staffing: z.stringbool().exactOptional(),
    stop_disruptions: z.stringbool().exactOptional(),
    token: z.string().exactOptional(),
    devid: z.string().exactOptional(),
    signature: z.string().exactOptional(),
  }),
  response: V3StopResponseSchema,
})
