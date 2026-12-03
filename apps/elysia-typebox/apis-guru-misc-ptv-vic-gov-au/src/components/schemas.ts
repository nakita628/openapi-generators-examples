import { t } from 'elysia'

export const V2ObjectSchema = t.Object({})

export const V2VoidSchema = t.Object({})

export const V3StopDepartureRequestRouteDirectionSchema = t.Object({
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description:
        'Direction of travel identifier; values returned by Directions API - v3/directions',
    }),
  ),
  direction_name: t.String({
    description: 'Name of direction of travel; values returned by Directions API - v3/directions',
  }),
  route_id: t.Optional(
    t.String({ description: 'Identifier of route; values returned by Routes API - v3/routes' }),
  ),
})

export const V3StopDepartureRequestSchema = t.Object({
  gtfs: t.Optional(
    t.Boolean({
      description:
        'Indicates that stop_id parameter will accept "GTFS stop_id" data and route_directions[x].route_id parameters will accept route_gtfs_id data',
    }),
  ),
  max_results: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Maximum number of results returned',
    }),
  ),
  route_directions: t.Array(V3StopDepartureRequestRouteDirectionSchema, {
    description: 'The route directions to find departures for at this stop.',
  }),
  route_type: t.Optional(
    t.UnionEnum([0, 1, 2, 3, 4], {
      description: 'Number identifying transport mode; values returned via RouteTypes API',
      default: undefined,
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Identifier of stop; values returned by Stops API',
    }),
  ),
})

export const V3BulkDeparturesRequestSchema = t.Object({
  date_utc: t.Optional(
    t.Date({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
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
      {
        description:
          'List objects to be returned in full (i.e. expanded) - options include: all, stop, route, run, direction, disruption, none',
      },
    ),
  ),
  include_cancelled: t.Optional(
    t.Boolean({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: t.Optional(
    t.Boolean({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: t.Optional(
    t.Boolean({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  requests: t.Array(V3StopDepartureRequestSchema, {
    description: 'Collection of departure requests',
  }),
})

export const V3DirectionSchema = t.Object({
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: t.Optional(t.String({ description: 'Name of direction of travel' })),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
})

export const V3DisruptionDirectionSchema = t.Object({
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: t.Optional(t.String({ description: 'Name of direction of travel' })),
  route_direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route and direction of travel combination identifier',
    }),
  ),
  service_time: t.Optional(
    t.String({
      description:
        'Time of service to which disruption applies, in 24 hour clock format (HH:MM:SS) AEDT/AEST; returns null if disruption applies to multiple (or no) services',
    }),
  ),
})

export const V3DisruptionRouteSchema = t.Object({
  direction: t.Optional(V3DisruptionDirectionSchema),
  route_gtfs_id: t.Optional(t.String({ description: 'GTFS Identifer of the route' })),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  route_name: t.Optional(t.String({ description: 'Name of route' })),
  route_number: t.Optional(
    t.String({ description: 'Route number presented to public (i.e. not route_id)' }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
})

export const V3DisruptionStopSchema = t.Object({
  stop_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  stop_name: t.Optional(t.String()),
})

export const V3DisruptionSchema = t.Object({
  colour: t.Optional(t.String()),
  description: t.Optional(t.String({ description: 'Description of the disruption' })),
  display_on_board: t.Optional(t.Boolean()),
  display_status: t.Optional(t.Boolean()),
  disruption_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Disruption information identifier',
    }),
  ),
  disruption_status: t.Optional(
    t.String({ description: 'Status of the disruption (e.g. "Planned", "Current")' }),
  ),
  disruption_type: t.Optional(t.String({ description: 'Type of disruption' })),
  from_date: t.Optional(
    t.Date({ description: 'Date and time at which disruption begins, in ISO 8601 UTC format' }),
  ),
  last_updated: t.Optional(
    t.Date({
      description:
        'Date and time disruption information was last updated by PTV, in ISO 8601 UTC format',
    }),
  ),
  published_on: t.Optional(
    t.Date({
      description:
        'Date and time disruption information is published on PTV website, in ISO 8601 UTC format',
    }),
  ),
  routes: t.Optional(
    t.Array(V3DisruptionRouteSchema, {
      description: 'Route relevant to a disruption (if applicable)',
    }),
  ),
  stops: t.Optional(
    t.Array(V3DisruptionStopSchema, {
      description: 'Stop relevant to a disruption (if applicable)',
    }),
  ),
  title: t.Optional(t.String({ description: 'Headline title summarising disruption information' })),
  to_date: t.Optional(
    t.Date({
      description:
        'Date and time at which disruption ends, in ISO 8601 UTC format (returns null if unknown)',
    }),
  ),
  url: t.Optional(t.String({ description: 'URL of relevant article on PTV website' })),
})

export const V3DepartureSchema = t.Object({
  at_platform: t.Optional(
    t.Boolean({
      description:
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
    }),
  ),
  departure_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
    }),
  ),
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  disruption_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Disruption information identifier(s)',
    }),
  ),
  estimated_departure_utc: t.Optional(
    t.Date({ description: 'Real-time estimate of departure time and date in ISO 8601 UTC format' }),
  ),
  flags: t.Optional(
    t.String({
      description:
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
    }),
  ),
  platform_number: t.Optional(
    t.String({
      description:
        'Platform number at stop (metropolitan train only; returns null for other modes)',
    }),
  ),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  run_id: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    }),
  ),
  run_ref: t.Optional(t.String({ description: 'Alphanumeric trip/service run identifier' })),
  scheduled_departure_utc: t.Optional(
    t.Date({
      description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
})

export const V3BulkDeparturesRouteDirectionResponseSchema = t.Object({
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: t.Optional(t.String({ description: 'Name of direction of travel' })),
  route_id: t.Optional(t.String({ description: 'Route identifier' })),
})

export const V3BulkDeparturesUpdateResponseSchema = t.Object({
  departures: t.Optional(
    t.Array(V3DepartureSchema, { description: 'Timetabled and real-time service departures' }),
  ),
  requested_route_direction: t.Optional(V3BulkDeparturesRouteDirectionResponseSchema),
  route_direction: t.Optional(V3BulkDeparturesRouteDirectionResponseSchema),
  route_direction_status: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'The status of the route direction (changed | unchanged).\r\n            If changed, requests should change the requested_route_direction for the route_direction supplied.',
      default: undefined,
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
})

export const V3VehicleDescriptorSchema = t.Object({
  air_conditioned: t.Optional(
    t.Boolean({
      description:
        'Indicator if vehicle is air conditioned. May be null. Only available for some tram runs.',
    }),
  ),
  description: t.Optional(
    t.String({
      description:
        'Vehicle description such as "6 Car Comeng", "6 Car Xtrapolis", "3 Car Comeng", "6 Car Siemens", "3 Car Siemens". May be null/empty.\r\n            Only available for some metropolitan train runs.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        'Operator identifier of the vehicle such as "26094". May be null/empty. Only available for some tram and bus runs.',
    }),
  ),
  length: t.Optional(
    t.String({ description: 'The length of the vehicle. Applies to CIS - Metro Trains' }),
  ),
  low_floor: t.Optional(
    t.Boolean({
      description:
        'Indicator if vehicle has a low floor. May be null. Only available for some tram runs.',
    }),
  ),
  operator: t.Optional(
    t.String({
      description:
        'Operator name of the vehicle such as "Metro Trains Melbourne", "Yarra Trams", "Ventura Bus Line", "CDC" or "Sita Bus Lines" . May be null/empty.\r\n            Only available for train, tram, v/line and some bus runs.',
    }),
  ),
  supplier: t.Optional(t.String({ description: 'Supplier of vehicle descriptor data.' })),
})

export const V3VehiclePositionSchema = t.Object({
  bearing: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Compass bearing of the vehicle when known, clockwise from True North, i.e., 0 is North and 90 is East. May be null.\r\n            Only available for some bus runs.',
    }),
  ),
  datetime_utc: t.Optional(
    t.Date({ description: 'Date and time that the vehicle position data was supplied.' }),
  ),
  direction: t.Optional(t.String({ description: 'CIS - Metro Train Vehicle Location Direction' })),
  easting: t.Optional(
    t.Number({
      format: 'double',
      description: 'CIS - Metro Train Vehicle Location Easting coordinate',
    }),
  ),
  expiry_time: t.Optional(
    t.Date({ description: 'CIS - Metro Train Vehicle Location data expiry time' }),
  ),
  latitude: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Geographic coordinate of latitude of the vehicle when known. May be null.\r\n            Only available for some bus runs.',
    }),
  ),
  longitude: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Geographic coordinate of longitude of the vehicle when known. \r\n            Only available for some bus runs.',
    }),
  ),
  northing: t.Optional(
    t.Number({
      format: 'double',
      description: 'CIS - Metro Train Vehicle Location Northing coordinate',
    }),
  ),
  supplier: t.Optional(t.String({ description: 'Supplier of vehicle position data.' })),
})

export const V3RunSchema = t.Object({
  destination_name: t.Optional(t.String({ description: 'Name of destination of run' })),
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  express_stop_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of remaining skipped/express stations for the run/service from a stop',
    }),
  ),
  final_stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'stop_id of final stop of run',
    }),
  ),
  geopath: t.Optional(t.Array(V2ObjectSchema, { description: 'Geopath of the route' })),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  run_id: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    }),
  ),
  run_ref: t.Optional(t.String({ description: 'Alphanumeric trip/service run identifier' })),
  run_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Chronological sequence of the trip/service run on the route in direction. Order ascendingly by this field to get chronological order (earliest first) of runs with the same route_id and direction_id.',
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'Status of metropolitan train run; returns "scheduled" for other modes',
    }),
  ),
  vehicle_descriptor: t.Optional(V3VehicleDescriptorSchema),
  vehicle_position: t.Optional(V3VehiclePositionSchema),
})

export const V3StatusSchema = t.Object({
  health: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'API system health status (0=offline, 1=online)',
      default: undefined,
    }),
  ),
  version: t.Optional(t.String({ description: 'API Version number' })),
})

export const V3BulkDeparturesStopResponseSchema = t.Object({
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_suburb: t.Optional(t.String({ description: 'suburb of stop' })),
})

export const V3BulkDeparturesResponseSchema = t.Object({
  directions: t.Optional(
    t.Array(V3DirectionSchema, { description: 'Directions of travel of route' }),
  ),
  disruptions: t.Optional(
    t.Record(t.String(), V3DisruptionSchema, {
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  responses: t.Optional(
    t.Array(V3BulkDeparturesUpdateResponseSchema, {
      description:
        'Contains departures for the requested stop and route(s). It includes details as to the route_direction and whether it is still valid.',
    }),
  ),
  routes: t.Optional(
    t.Array(V2ObjectSchema, {
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  runs: t.Optional(t.Array(V3RunSchema, { description: 'Individual trips/services of a route' })),
  status: t.Optional(V3StatusSchema),
  stops: t.Optional(
    t.Record(t.String(), V3BulkDeparturesStopResponseSchema, {
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    }),
  ),
})

export const V3DeparturesBroadParametersSchema = t.Object({
  date_utc: t.Optional(
    t.Date({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
    }),
  ),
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
      {
        description:
          'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
      },
    ),
  ),
  gtfs: t.Optional(
    t.Boolean({ description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data' }),
  ),
  include_cancelled: t.Optional(
    t.Boolean({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: t.Optional(
    t.Boolean({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: t.Optional(
    t.Boolean({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  max_results: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum number of results returned',
    }),
  ),
  platform_numbers: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Filter by platform number at stop',
    }),
  ),
})

export const V3StopModelSchema = t.Object({
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  stop_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: t.Optional(t.String({ description: 'suburb of stop' })),
})

export const V3DeparturesResponseSchema = t.Object({
  departures: t.Optional(
    t.Array(V3DepartureSchema, { description: 'Timetabled and real-time service departures' }),
  ),
  directions: t.Optional(
    t.Record(t.String(), V3DirectionSchema, { description: 'Directions of travel of route' }),
  ),
  disruptions: t.Optional(
    t.Record(t.String(), V3DisruptionSchema, {
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  routes: t.Optional(
    t.Record(t.String(), V2ObjectSchema, {
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  runs: t.Optional(
    t.Record(t.String(), V3RunSchema, { description: 'Individual trips/services of a route' }),
  ),
  status: t.Optional(V3StatusSchema),
  stops: t.Optional(
    t.Record(t.String(), V3StopModelSchema, {
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    }),
  ),
})

export const V3DeparturesSpecificParametersSchema = t.Object({
  date_utc: t.Optional(
    t.Date({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
    }),
  ),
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
      {
        description:
          'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
      },
    ),
  ),
  gtfs: t.Optional(
    t.Boolean({ description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data' }),
  ),
  include_cancelled: t.Optional(
    t.Boolean({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: t.Optional(
    t.Boolean({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: t.Optional(
    t.Boolean({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  max_results: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum number of results returned',
    }),
  ),
})

export const V3DirectionWithDescriptionSchema = t.Object({
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: t.Optional(t.String({ description: 'Name of direction of travel' })),
  route_direction_description: t.Optional(t.String()),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
})

export const V3DirectionsResponseSchema = t.Object({
  directions: t.Optional(
    t.Array(V3DirectionWithDescriptionSchema, { description: 'Directions of travel of route' }),
  ),
  status: t.Optional(V3StatusSchema),
})

export const V3DisruptionModeSchema = t.Object({
  disruption_mode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Disruption mode identifier',
    }),
  ),
  disruption_mode_name: t.Optional(t.String({ description: 'Name of disruption mode' })),
})

export const V3DisruptionModesResponseSchema = t.Object({
  disruption_modes: t.Optional(
    t.Array(V3DisruptionModeSchema, { description: 'Transport mode identifiers' }),
  ),
  status: t.Optional(V3StatusSchema),
})

export const V3DisruptionResponseSchema = t.Object({
  disruption: t.Optional(V3DisruptionSchema),
  status: t.Optional(V3StatusSchema),
})

export const V3DisruptionsSchema = t.Object({
  ferry: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to ferry',
    }),
  ),
  general: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to multiple route_types',
    }),
  ),
  interstate_train: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to interstate train',
    }),
  ),
  metro_bus: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to metropolitan bus',
    }),
  ),
  metro_train: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to metropolitan train',
    }),
  ),
  metro_tram: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to metropolitan tram',
    }),
  ),
  night_bus: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to night bus',
    }),
  ),
  regional_bus: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to regional bus',
    }),
  ),
  regional_coach: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to V/Line coach',
    }),
  ),
  regional_train: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to V/Line train',
    }),
  ),
  school_bus: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to school bus',
    }),
  ),
  skybus: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to skybus',
    }),
  ),
  taxi: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to taxi',
    }),
  ),
  telebus: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Subset of disruption information applicable to telebus services',
    }),
  ),
})

export const V3DisruptionsResponseSchema = t.Object({
  disruptions: t.Optional(V3DisruptionsSchema),
  status: t.Optional(V3StatusSchema),
})

export const V3DynamoDbTimetableSchema = t.Object({
  applicable_local_date: t.ReadonlyOptional(
    t.String({ description: 'Formated date string of applicable date', readOnly: true }),
  ),
  exists: t.Optional(
    t.Boolean({
      description:
        'True if the named table has been created in DynamoDB (i.e. at least one departure record has been loaded),\r\n            or false if there are no records for this date and transport type.',
    }),
  ),
  parser_mapping_version: t.Optional(
    t.String({ description: 'Diva Mapping Version used to load Parser into DynamoDB' }),
  ),
  parser_version: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Parser verison' }),
  ),
  pt_mapping_version: t.Optional(
    t.String({ description: 'Diva Mapping Version used to load PT into DynamoDB' }),
  ),
  pt_version: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'PT version' }),
  ),
  table_name: t.Optional(t.String({ description: 'Name of corresponding table in DynamoDB.' })),
  transport_type: t.Optional(
    t.UnionEnum([0, 1, 2, 3, 4], {
      description: 'A.k.a. Transport Mode (e.g. Train, Tram, Bus, V/Line, Nightrider)',
      default: undefined,
    }),
  ),
})

export const V3DynamoDbTimetablesReponseSchema = t.Object({
  status: t.Optional(V3StatusSchema),
  timetables: t.Optional(t.Array(V3DynamoDbTimetableSchema)),
})

export const V3ErrorResponseSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'Error message' })),
    status: t.Optional(V3StatusSchema),
  },
  { description: 'An error response' },
)

export const V3FareEstimateResponseSchema = t.Unknown()

export const V3GenerateDivaMappingResponseSchema = t.Object({
  mapping_version: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.Optional(V3StatusSchema),
})

export const V3OutletSchema = t.Object({
  outlet_business: t.Optional(t.String({ description: 'The business name of the outlet' })),
  outlet_business_hour_fri: t.Optional(t.String({ description: 'The business hours on Friday' })),
  outlet_business_hour_mon: t.Optional(t.String({ description: 'The business hours on Monday' })),
  outlet_business_hour_sat: t.Optional(t.String({ description: 'The business hours on Saturday' })),
  outlet_business_hour_sun: t.Optional(t.String({ description: 'The business hours on Sunday' })),
  outlet_business_hour_thur: t.Optional(
    t.String({ description: 'The business hours on Thursday' }),
  ),
  outlet_business_hour_tue: t.Optional(t.String({ description: 'The business hours on Tuesday' })),
  outlet_business_hour_wed: t.Optional(
    t.String({ description: 'The business hours on Wednesday' }),
  ),
  outlet_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at outlet' }),
  ),
  outlet_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at outlet' }),
  ),
  outlet_name: t.Optional(t.String({ description: 'The location name of the outlet' })),
  outlet_notes: t.Optional(
    t.String({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    }),
  ),
  outlet_postcode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The postcode for the outlet',
    }),
  ),
  outlet_slid_spid: t.Optional(t.String({ description: 'The SLID / SPID' })),
  outlet_suburb: t.Optional(t.String({ description: 'The city/municipality the outlet is in' })),
})

export const V3OutletGeolocationSchema = t.Object({
  outlet_business: t.Optional(t.String({ description: 'The business name of the outlet' })),
  outlet_business_hour_fri: t.Optional(t.String({ description: 'The business hours on Friday' })),
  outlet_business_hour_mon: t.Optional(t.String({ description: 'The business hours on Monday' })),
  outlet_business_hour_sat: t.Optional(t.String({ description: 'The business hours on Saturday' })),
  outlet_business_hour_sun: t.Optional(t.String({ description: 'The business hours on Sunday' })),
  outlet_business_hour_thur: t.Optional(
    t.String({ description: 'The business hours on Thursday' }),
  ),
  outlet_business_hour_tue: t.Optional(t.String({ description: 'The business hours on Tuesday' })),
  outlet_business_hour_wed: t.Optional(
    t.String({ description: 'The business hours on Wednesday' }),
  ),
  outlet_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
    }),
  ),
  outlet_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at outlet' }),
  ),
  outlet_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at outlet' }),
  ),
  outlet_name: t.Optional(t.String({ description: 'The location name of the outlet' })),
  outlet_notes: t.Optional(
    t.String({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    }),
  ),
  outlet_postcode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The postcode for the outlet',
    }),
  ),
  outlet_slid_spid: t.Optional(t.String({ description: 'The SLID / SPID' })),
  outlet_suburb: t.Optional(t.String({ description: 'The city/municipality the outlet is in' })),
})

export const V3OutletGeolocationParametersSchema = t.Object({
  max_distance: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters (default = 300)',
    }),
  ),
  max_results: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum number of results returned (default = 30)',
    }),
  ),
})

export const V3OutletGeolocationResponseSchema = t.Object({
  outlets: t.Optional(t.Array(V3OutletGeolocationSchema, { description: 'myki ticket outlets' })),
  status: t.Optional(V3StatusSchema),
})

export const V3OutletParametersSchema = t.Object({
  max_results: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum number of results returned (default = 30)',
    }),
  ),
})

export const V3OutletResponseSchema = t.Object({
  outlets: t.Optional(t.Array(V3OutletSchema, { description: 'myki ticket outlets' })),
  status: t.Optional(V3StatusSchema),
})

export const V3PatternDepartureSchema = t.Object({
  at_platform: t.Optional(
    t.Boolean({
      description:
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
    }),
  ),
  departure_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
    }),
  ),
  direction_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Direction of travel identifier',
    }),
  ),
  disruption_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Disruption information identifier(s)',
    }),
  ),
  estimated_departure_utc: t.Optional(
    t.Date({ description: 'Real-time estimate of departure time and date in ISO 8601 UTC format' }),
  ),
  flags: t.Optional(
    t.String({
      description:
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
    }),
  ),
  platform_number: t.Optional(
    t.String({
      description:
        'Platform number at stop (metropolitan train only; returns null for other modes)',
    }),
  ),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  run_id: t.ReadonlyOptional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    }),
  ),
  run_ref: t.Optional(t.String({ description: 'Alphanumeric trip/service run identifier' })),
  scheduled_departure_utc: t.Optional(
    t.Date({
      description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
    }),
  ),
  skipped_stops: t.Optional(
    t.Array(V3StopModelSchema, {
      description: 'The stops to be skipped following the current departure in order.',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
})

export const V3ResultOutletSchema = t.Object({
  outlet_business: t.Optional(t.String({ description: 'The business name of the outlet' })),
  outlet_business_hour_fri: t.Optional(t.String({ description: 'The business hours on Friday' })),
  outlet_business_hour_mon: t.Optional(t.String({ description: 'The business hours on Monday' })),
  outlet_business_hour_sat: t.Optional(t.String({ description: 'The business hours on Saturday' })),
  outlet_business_hour_sun: t.Optional(t.String({ description: 'The business hours on Sunday' })),
  outlet_business_hour_thur: t.Optional(
    t.String({ description: 'The business hours on Thursday' }),
  ),
  outlet_business_hour_tue: t.Optional(t.String({ description: 'The business hours on Tuesday' })),
  outlet_business_hour_wed: t.Optional(
    t.String({ description: 'The business hours on Wednesday' }),
  ),
  outlet_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
    }),
  ),
  outlet_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at outlet' }),
  ),
  outlet_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at outlet' }),
  ),
  outlet_name: t.Optional(t.String({ description: 'The location name of the outlet' })),
  outlet_notes: t.Optional(
    t.String({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    }),
  ),
  outlet_postcode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The postcode for the outlet',
    }),
  ),
  outlet_slid_spid: t.Optional(t.String({ description: 'The SLID / SPID' })),
  outlet_suburb: t.Optional(t.String({ description: 'The city/municipality the outlet is in' })),
})

export const V3RouteServiceStatusSchema = t.Object({
  description: t.Optional(t.String()),
  timestamp: t.Optional(t.Date()),
})

export const V3ResultRouteSchema = t.Object({
  route_gtfs_id: t.Optional(t.String({ description: 'GTFS Identifer of the route' })),
  route_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Route identifier',
    }),
  ),
  route_name: t.Optional(t.String({ description: 'Name of route' })),
  route_number: t.Optional(
    t.String({ description: 'Route number presented to public (nb. not route_id)' }),
  ),
  route_service_status: t.Optional(V3RouteServiceStatusSchema),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
})

export const V3ResultStopSchema = t.Object({
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  routes: t.Optional(
    t.Array(V3ResultRouteSchema, { description: 'List of routes travelling through the stop' }),
  ),
  stop_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: t.Optional(t.String({ description: 'suburb of stop' })),
})

export const V3RouteDeparturesSpecificParametersSchema = t.Object({
  date_utc: t.Optional(
    t.Date({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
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
      {
        description:
          'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
      },
    ),
  ),
  include_cancelled: t.Optional(
    t.Boolean({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: t.Optional(
    t.Boolean({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: t.Optional(
    t.Boolean({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  max_results: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum number of results returned',
    }),
  ),
  scheduled_timetables: t.Optional(
    t.Boolean({
      description:
        'When set to true, all timetable information returned by Chronos will be sourced from the scheduled timetables,\r\n            while when set to false (default state), the operational timetables will be used where available.',
    }),
  ),
  train_scheduled_timetables: t.Optional(
    t.Boolean({ description: 'DEPRECATED - use `scheduled_timetables` instead' }),
  ),
})

export const V3RouteResponseSchema = t.Object({
  route: t.Optional(V2ObjectSchema),
  status: t.Optional(V3StatusSchema),
})

export const V3RouteTypeSchema = t.Object({
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  route_type_name: t.Optional(t.String({ description: 'Name of transport mode' })),
})

export const V3RouteTypesResponseSchema = t.Object({
  route_types: t.Optional(
    t.Array(V3RouteTypeSchema, { description: 'Transport mode identifiers' }),
  ),
  status: t.Optional(V3StatusSchema),
})

export const V3RunResponseSchema = t.Object({
  run: t.Optional(V3RunSchema),
  status: t.Optional(V3StatusSchema),
})

export const V3RunsResponseSchema = t.Object({
  runs: t.Optional(t.Array(V3RunSchema, { description: 'Individual trips/services of a route' })),
  status: t.Optional(V3StatusSchema),
})

export const V3SearchParametersSchema = t.Object({
  include_addresses: t.Optional(
    t.Boolean({ description: 'Placeholder for future development; currently unavailable' }),
  ),
  include_outlets: t.Optional(
    t.Boolean({
      description: 'Indicates if outlets will be returned in response (default = true)',
    }),
  ),
  latitude: t.Optional(
    t.Number({ format: 'float', description: 'Filter by geographic coordinate of latitude' }),
  ),
  longitude: t.Optional(
    t.Number({ format: 'float', description: 'Filter by geographic coordinate of longitude' }),
  ),
  match_route_by_suburb: t.Optional(
    t.Boolean({
      description:
        'Indicates whether to find routes by suburbs in the search term (default = true)',
    }),
  ),
  match_stop_by_gtfs_stop_id: t.Optional(
    t.Boolean({
      description:
        'Indicates whether to search for stops according to a metlink stop ID (default = false)',
    }),
  ),
  match_stop_by_suburb: t.Optional(
    t.Boolean({
      description: 'Indicates whether to find stops by suburbs in the search term (default = true)',
    }),
  ),
  max_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters',
    }),
  ),
  route_types: t.Optional(
    t.Array(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined }), {
      description:
        'Filter by route_type; values returned via RouteTypes API (note: stops and routes are ordered by route_types specified)',
    }),
  ),
})

export const V3SearchResultSchema = t.Object({
  outlets: t.Optional(t.Array(V3ResultOutletSchema, { description: 'myki ticket outlets' })),
  routes: t.Optional(
    t.Array(V3ResultRouteSchema, {
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  status: t.Optional(V3StatusSchema),
  stops: t.Optional(
    t.Array(V3ResultStopSchema, {
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    }),
  ),
})

export const V3SiriReferenceDataDetailSchema = t.Object({
  direction_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  route_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  route_number_short: t.Optional(t.String({ description: 'Route number' })),
  route_type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  tracking_supplier_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Authority (Upstream SIRI provider) of a route and direction',
    }),
  ),
})

export const V3SiriStopsRefsDictionarySchema = t.Object({
  stop_point_refs: t.ReadonlyOptional(
    t.Record(t.String(), V3SiriReferenceDataDetailSchema, { readOnly: true }),
  ),
  unmatched_stop_point_refs: t.ReadonlyOptional(
    t.Record(t.String(), t.String(), { readOnly: true }),
  ),
})

export const V3SiriDirectionRefsDictionarySchema = t.Object({
  direction_refs: t.ReadonlyOptional(
    t.Record(t.String(), V3SiriStopsRefsDictionarySchema, { readOnly: true }),
  ),
})

export const V3SiriDownstreamSubscriptionTopicSchema = t.Object({
  direction_ref: t.Optional(t.UnionEnum([1, 2, 5, 10, 16, 32, 65, 130], { default: undefined })),
  line_ref: t.Optional(t.String()),
  route_type: t.Optional(t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })),
})

export const V3SiriDownstreamSubscriptionSchema = t.Object({
  consumer_address: t.Optional(t.String()),
  initial_termination_time: t.Optional(t.Date()),
  message_type: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
  preview_interval: t.Optional(t.String()),
  siri_format: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
  siri_version: t.Optional(t.String({ pattern: '1.3|2.0' })),
  subscriber_ref: t.Optional(t.String()),
  subscription_ref: t.Optional(t.String()),
  topics: t.Optional(t.Array(V3SiriDownstreamSubscriptionTopicSchema)),
  validity_period_end: t.Optional(t.Date()),
  validity_period_start: t.Optional(t.Date()),
})

export const V3SiriDownstreamSubscriptionDeleteRequestSchema = t.Object({
  subscriber_ref: t.String({ description: 'Siri Subscriber Ref' }),
  subscription_ref: t.Optional(
    t.Array(t.String(), {
      description:
        'Siri Subscription Reference(s) - Unique to a Subscriber Ref.\r\n            If `null`, then all subscriptions will be terminated for the referenced Subscriber.',
    }),
  ),
})

export const V3SiriDownstreamSubscriptionResponseSchema = t.Object({
  valid_until: t.Optional(t.Date({ description: 'The Data Horizon of Chronos' })),
})

export const V3SiriSubscriptionTopicSchema = t.Object({
  direction_ref: t.Optional(
    t.UnionEnum([1, 2, 5, 10, 16, 32, 65, 130], {
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
      default: undefined,
    }),
  ),
  line_ref: t.String({ description: 'Siri LineRef' }),
  route_type: t.UnionEnum([0, 1, 2, 3, 4], {
    description: 'Route Type eg. 0 (Train) 1 (Tram) 2 (Bus) 3 (Vline) 4 (NightRider)',
    default: undefined,
  }),
})

export const V3SiriEstimatedTimetableSubscriptionRequestSchema = t.Object({
  consumer_address: t.String({
    description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
  }),
  initial_termination_time: t.Date({
    description: 'Siri Initial Termination Time - Expiry of the subscription',
  }),
  preview_interval: t.String({ description: 'Siri Preview Interval' }),
  siri_format: t.UnionEnum([0, 1], {
    description: "Siri Message Format 'xml' or 'json'",
    default: undefined,
  }),
  siri_version: t.String({
    pattern: '1.3|2.0',
    description: "Siri Message Version '1.3' or '2.0'",
  }),
  subscriber_ref: t.String({ description: 'Siri Subscriber Ref' }),
  subscription_ref: t.String({ description: 'Siri Subscription Ref - Unique to a Subscriber Ref' }),
  topics: t.Array(V3SiriSubscriptionTopicSchema),
})

export const V3SiriLineRefSchema = t.Object({
  direction_ref: t.Optional(
    t.UnionEnum([1, 2, 5, 10, 16, 32, 65, 130], {
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
      default: undefined,
    }),
  ),
  line_ref: t.String({ description: 'Siri LineRef' }),
})

export const V3SiriLineRefDirectionRefStopPointRefSchema = t.Object({
  direction_ref: t.UnionEnum([1, 2, 5, 10, 16, 32, 65, 130], {
    description:
      'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    default: undefined,
  }),
  line_ref: t.String({ description: 'Siri LineRef' }),
  stop_point_ref: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Siri StopPointRef',
  }),
})

export const V3SiriLineRefDirectionRefsDictionarySchema = t.Object({
  direction_refs: t.Optional(t.Record(t.String(), t.Array(V3SiriReferenceDataDetailSchema))),
  unmatched_direction_refs: t.Optional(t.Record(t.String(), t.String())),
})

export const V3SiriLineRefMappingsResponseSchema = t.Object({
  line_refs: t.Optional(t.Record(t.String(), V3SiriLineRefDirectionRefsDictionarySchema)),
  mapping_version: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.Optional(V3StatusSchema),
})

export const V3SiriLineRefsRequestSchema = t.Object({
  line_refs: t.Optional(t.Array(V3SiriLineRefSchema)),
  mapping_version: t.String({
    description:
      'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
  }),
})

export const V3SiriProductionTimetableSubscriptionRequestSchema = t.Object({
  consumer_address: t.String({
    description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
  }),
  end_time: t.Date({ description: 'Siri End Time of the Validity Period' }),
  initial_termination_time: t.Date({
    description: 'Siri Initial Termination Time - Expiry of the subscription',
  }),
  siri_format: t.UnionEnum([0, 1], {
    description: "Siri Message Format 'xml' or 'json'",
    default: undefined,
  }),
  siri_version: t.String({
    pattern: '1.3|2.0',
    description: "Siri Message Version '1.3' or '2.0'",
  }),
  start_time: t.Date({ description: 'Siri Start Time of the Validity Period' }),
  subscriber_ref: t.String({ description: 'Siri Subscriber Ref' }),
  subscription_ref: t.String({ description: 'Siri Subscription Ref - Unique to a Subscriber Ref' }),
  topics: t.Array(V3SiriSubscriptionTopicSchema),
})

export const V3StopPointSchema = t.Object({
  stop_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const V3SiriReferenceDataMappingsResponseSchema = t.Object({
  line_refs: t.ReadonlyOptional(
    t.Record(t.String(), V3SiriDirectionRefsDictionarySchema, {
      description: 'SIRI LineRef',
      readOnly: true,
    }),
  ),
  mapping_version: t.ReadonlyOptional(t.String({ readOnly: true })),
  status: t.Optional(V3StatusSchema),
  stop_point_refs: t.ReadonlyOptional(t.Record(t.String(), V3StopPointSchema, { readOnly: true })),
})

export const V3SiriReferenceDataRequestSchema = t.Object({
  date_utc: t.Optional(
    t.Date({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  line_refs: t.Array(V3SiriLineRefDirectionRefStopPointRefSchema),
  mapping_version: t.String({
    description:
      'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
  }),
  stop_point_refs: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Siri StopPointRef',
    }),
  ),
})

export const V3StopAccessibilityWheelchairSchema = t.Object({
  accessible_ramp: t.Optional(t.Boolean()),
  low_ticket_counter: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is at least one low ticket counter at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  manouvering: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is a space for mobility device to board on or off a transport mode',
    }),
  ),
  parking: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is at least one accessible parking spot at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  raised_platform: t.Optional(
    t.Boolean({ description: 'Indicates if there is a raised platform to board a train' }),
  ),
  raised_platform_shelther: t.Optional(
    t.Boolean({ description: 'Indicates if there is shelter near the raised platform' }),
  ),
  ramp: t.Optional(
    t.Boolean({ description: 'Indicates if there are ramps (&lt;1:14) at the stop/platform' }),
  ),
  secondary_path: t.Optional(
    t.Boolean({ description: 'Indicates if there is a path beyond the stop which is accessible' }),
  ),
  steep_ramp: t.Optional(
    t.Boolean({ description: 'Indicates if there are ramps (&gt;1:14) at the stop/platform' }),
  ),
  telephone: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is at least one accessible telephone at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  toilet: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is at least one accessible toilet at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
})

export const V3StopAccessibilitySchema = t.Object({
  audio_customer_information: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is at least one audio customer information at the stop/platform',
    }),
  ),
  escalator: t.Optional(
    t.Boolean({
      description:
        'Indicates if there is at least one accessible escalator at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  hearing_loop: t.Optional(
    t.Boolean({
      description: 'Indicates if there is a hearing loop facility at the stop/platform',
    }),
  ),
  lift: t.Optional(
    t.Boolean({ description: 'Indicates if there is an elevator at the stop/platform' }),
  ),
  lighting: t.Optional(t.Boolean({ description: 'Indicates if there is lighting at the stop' })),
  platform_number: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Indicates the platform number for xivic information (Platform 0 indicates general stop facilities)',
    }),
  ),
  stairs: t.Optional(
    t.Boolean({ description: 'Indicates if there are stairs available in the stop' }),
  ),
  stop_accessible: t.Optional(t.Boolean({ description: 'Indicates if the stop is accessible' })),
  tactile_ground_surface_indicator: t.Optional(
    t.Boolean({
      description:
        'Indicates if there are tactile tiles (also known as tactile ground surface indicators, or TGSIs) at the stop',
    }),
  ),
  waiting_room: t.Optional(
    t.Boolean({ description: 'Indicates if there is a general waiting area at the stop' }),
  ),
  wheelchair: t.Optional(V3StopAccessibilityWheelchairSchema),
})

export const V3StopAmenityDetailsSchema = t.Object({
  car_parking: t.Optional(
    t.String({ description: 'The number of free car parking spots at the stop' }),
  ),
  cctv: t.Optional(
    t.Boolean({
      description:
        'Indicates if there are CCTV (i.e. closed circuit television) cameras at the stop',
    }),
  ),
  taxi_rank: t.Optional(
    t.Boolean({ description: 'Indicates if there is a taxi rank at or near the stop' }),
  ),
  toilet: t.Optional(
    t.Boolean({ description: 'Indicates if there is a public toilet at or near the stop' }),
  ),
})

export const V3StopBasicSchema = t.Object({
  stop_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  stop_name: t.Optional(t.String()),
})

export const V3StopGpsSchema = t.Object({
  latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
})

export const V3StopLocationSchema = t.Object({ gps: t.Optional(V3StopGpsSchema) })

export const V3StopStaffingSchema = t.Object({
  fri_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  fri_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  fri_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  fri_pm_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  mon_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  mon_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  mon_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  mon_pm_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  ph_additional_text: t.Optional(t.String({ description: 'Stop staffing hours' })),
  ph_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  ph_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sat_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sat_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sat_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sat_pm_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sun_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sun_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sun_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  sun_pm_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  thu_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  thu_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  thu_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  thu_pm_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  tue_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  tue_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  tue_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  tue_pm_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  wed_am_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
  wed_am_to: t.Optional(t.String({ description: 'Stop staffing hours' })),
  wed_pm_To: t.Optional(t.String({ description: 'Stop staffing hours' })),
  wed_pm_from: t.Optional(t.String({ description: 'Stop staffing hours' })),
})

export const V3StopDetailsSchema = t.Object({
  disruption_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Disruption information identifier(s)',
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  routes: t.Optional(
    t.Array(V2ObjectSchema, { description: 'Routes travelling through the stop' }),
  ),
  station_description: t.Optional(
    t.String({
      description: 'The definition applicable to the station_type; returns null for V/Line train',
    }),
  ),
  station_type: t.Optional(
    t.String({
      description:
        'Type of metropolitan train station (i.e. "Premium", "Host" or "Unstaffed" station); returns null for V/Line train',
    }),
  ),
  stop_accessibility: t.Optional(V3StopAccessibilitySchema),
  stop_amenities: t.Optional(V3StopAmenityDetailsSchema),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_location: t.Optional(V3StopLocationSchema),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_staffing: t.Optional(V3StopStaffingSchema),
})

export const V3StopGeosearchSchema = t.Object({
  disruption_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Disruption information identifier(s)',
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  routes: t.Optional(
    t.Array(V2ObjectSchema, { description: 'List of routes travelling through the stop' }),
  ),
  stop_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: t.Optional(t.String({ description: 'suburb of stop' })),
})

export const V3StopTicketSchema = t.Object({
  is_free_fare_zone: t.Optional(
    t.Boolean({ description: 'Indicates whether the stop is inside the free fare zone' }),
  ),
  ticket_checks: t.Optional(t.Boolean()),
  ticket_machine: t.Optional(t.Boolean()),
  ticket_type: t.Optional(
    t.String({ description: 'Indicates the ticket type for the stop (myki, paper or both)' }),
  ),
  ticket_zones: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  vline_reservation: t.Optional(t.Boolean()),
  zone: t.Optional(t.String({ description: 'Description of the zone' })),
})

export const V3StopOnRouteSchema = t.Object({
  disruption_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Disruption information identifier(s)',
    }),
  ),
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: t.Optional(t.String({ description: 'suburb of stop' })),
  stop_ticket: t.Optional(V3StopTicketSchema),
})

export const V3StopResponseSchema = t.Object({
  disruptions: t.Optional(
    t.Record(t.String(), V3DisruptionSchema, {
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  status: t.Optional(V3StatusSchema),
  stop: t.Optional(V3StopDetailsSchema),
})

export const V3StoppingPatternStopSchema = t.Object({
  route_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Transport mode identifier',
    }),
  ),
  stop_distance: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Stop identifier',
    }),
  ),
  stop_landmark: t.Optional(t.String({ description: 'Landmark in proximity of stop' })),
  stop_latitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: t.Optional(
    t.Number({ format: 'float', description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: t.Optional(t.String({ description: 'Name of stop' })),
  stop_sequence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: t.Optional(t.String({ description: 'suburb of stop' })),
  stop_ticket: t.Optional(V3StopTicketSchema),
})

export const V3StoppingPatternSchema = t.Object({
  departures: t.Optional(
    t.Array(V3PatternDepartureSchema, {
      description: 'Timetabled and real-time service departures',
    }),
  ),
  directions: t.Optional(
    t.Record(t.String(), V3DirectionSchema, { description: 'Directions of travel of route' }),
  ),
  disruptions: t.Optional(
    t.Array(V3DisruptionSchema, {
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  routes: t.Optional(
    t.Record(t.String(), V2ObjectSchema, {
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  runs: t.Optional(
    t.Record(t.String(), V3RunSchema, { description: 'Individual trips/services of a route' }),
  ),
  status: t.Optional(V3StatusSchema),
  stops: t.Optional(
    t.Record(t.String(), V3StoppingPatternStopSchema, {
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    }),
  ),
})

export const V3StopsByDistanceResponseSchema = t.Object({
  disruptions: t.Optional(
    t.Record(t.String(), V3DisruptionSchema, {
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  status: t.Optional(V3StatusSchema),
  stops: t.Optional(
    t.Array(V3StopGeosearchSchema, {
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    }),
  ),
})

export const V3StopsOnRouteResponseSchema = t.Object({
  disruptions: t.Optional(
    t.Record(t.String(), V3DisruptionSchema, {
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  geopath: t.Optional(t.Array(V2ObjectSchema, { description: 'GeoPath for the route' })),
  status: t.Optional(V3StatusSchema),
  stops: t.Optional(
    t.Array(V3StopOnRouteSchema, {
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    }),
  ),
})
