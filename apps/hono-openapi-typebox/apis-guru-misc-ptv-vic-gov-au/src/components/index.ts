import { Type, type Static } from 'typebox'

export const V2ObjectSchema = Type.Object({}, { ref: 'V2.Object' })

export type V2Object = Static<typeof V2ObjectSchema>

export const V2VoidSchema = Type.Object({}, { ref: 'V2.Void' })

export type V2Void = Static<typeof V2VoidSchema>

export const V3StopDepartureRequestRouteDirectionSchema = Type.Object(
  {
    direction_id: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'Direction of travel identifier; values returned by Directions API - v3/directions',
      }),
    ),
    direction_name: Type.String({
      description: 'Name of direction of travel; values returned by Directions API - v3/directions',
    }),
    route_id: Type.Optional(
      Type.String({
        description: 'Identifier of route; values returned by Routes API - v3/routes',
      }),
    ),
  },
  { ref: 'V3.StopDepartureRequestRouteDirection' },
)

export type V3StopDepartureRequestRouteDirection = Static<
  typeof V3StopDepartureRequestRouteDirectionSchema
>

export const V3StopDepartureRequestSchema = Type.Object(
  {
    gtfs: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that stop_id parameter will accept "GTFS stop_id" data and route_directions[x].route_id parameters will accept route_gtfs_id data',
      }),
    ),
    max_results: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Maximum number of results returned',
      }),
    ),
    route_directions: Type.Array(V3StopDepartureRequestRouteDirectionSchema, {
      description: 'The route directions to find departures for at this stop.',
    }),
    route_type: Type.Optional(
      Type.Union(
        [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        { description: 'Number identifying transport mode; values returned via RouteTypes API' },
      ),
    ),
    stop_id: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Identifier of stop; values returned by Stops API',
      }),
    ),
  },
  { ref: 'V3.StopDepartureRequest' },
)

export type V3StopDepartureRequest = Static<typeof V3StopDepartureRequestSchema>

export const V3BulkDeparturesRequestSchema = Type.Object(
  {
    date_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      }),
    ),
    expand: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('All'),
          Type.Literal('Stop'),
          Type.Literal('Route'),
          Type.Literal('Run'),
          Type.Literal('Direction'),
          Type.Literal('Disruption'),
          Type.Literal('VehicleDescriptor'),
          Type.Literal('VehiclePosition'),
          Type.Literal('None'),
        ]),
        {
          description:
            'List objects to be returned in full (i.e. expanded) - options include: all, stop, route, run, direction, disruption, none',
        },
      ),
    ),
    include_cancelled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      }),
    ),
    include_geopath: Type.Optional(
      Type.Boolean({ description: 'Indicates if the route geopath should be returned' }),
    ),
    look_backwards: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      }),
    ),
    requests: Type.Array(V3StopDepartureRequestSchema, {
      description: 'Collection of departure requests',
    }),
  },
  { ref: 'V3.BulkDeparturesRequest' },
)

export type V3BulkDeparturesRequest = Static<typeof V3BulkDeparturesRequestSchema>

export const V3DirectionSchema = Type.Object(
  {
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    direction_name: Type.Optional(Type.String({ description: 'Name of direction of travel' })),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
  },
  { ref: 'V3.Direction' },
)

export type V3Direction = Static<typeof V3DirectionSchema>

export const V3DisruptionDirectionSchema = Type.Object(
  {
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    direction_name: Type.Optional(Type.String({ description: 'Name of direction of travel' })),
    route_direction_id: Type.Optional(
      Type.Integer({ description: 'Route and direction of travel combination identifier' }),
    ),
    service_time: Type.Optional(
      Type.String({
        description:
          'Time of service to which disruption applies, in 24 hour clock format (HH:MM:SS) AEDT/AEST; returns null if disruption applies to multiple (or no) services',
      }),
    ),
  },
  { ref: 'V3.DisruptionDirection' },
)

export type V3DisruptionDirection = Static<typeof V3DisruptionDirectionSchema>

export const V3DisruptionRouteSchema = Type.Object(
  {
    direction: Type.Optional(V3DisruptionDirectionSchema),
    route_gtfs_id: Type.Optional(Type.String({ description: 'GTFS Identifer of the route' })),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    route_name: Type.Optional(Type.String({ description: 'Name of route' })),
    route_number: Type.Optional(
      Type.String({ description: 'Route number presented to public (i.e. not route_id)' }),
    ),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
  },
  { ref: 'V3.DisruptionRoute' },
)

export type V3DisruptionRoute = Static<typeof V3DisruptionRouteSchema>

export const V3DisruptionStopSchema = Type.Object(
  { stop_id: Type.Optional(Type.Integer()), stop_name: Type.Optional(Type.String()) },
  { ref: 'V3.DisruptionStop' },
)

export type V3DisruptionStop = Static<typeof V3DisruptionStopSchema>

export const V3DisruptionSchema = Type.Object(
  {
    colour: Type.Optional(Type.String()),
    description: Type.Optional(Type.String({ description: 'Description of the disruption' })),
    display_on_board: Type.Optional(Type.Boolean()),
    display_status: Type.Optional(Type.Boolean()),
    disruption_id: Type.Optional(
      Type.Integer({ description: 'Disruption information identifier' }),
    ),
    disruption_status: Type.Optional(
      Type.String({ description: 'Status of the disruption (e.g. "Planned", "Current")' }),
    ),
    disruption_type: Type.Optional(Type.String({ description: 'Type of disruption' })),
    from_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time at which disruption begins, in ISO 8601 UTC format',
      }),
    ),
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time disruption information was last updated by PTV, in ISO 8601 UTC format',
      }),
    ),
    published_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time disruption information is published on PTV website, in ISO 8601 UTC format',
      }),
    ),
    routes: Type.Optional(
      Type.Array(V3DisruptionRouteSchema, {
        description: 'Route relevant to a disruption (if applicable)',
      }),
    ),
    stops: Type.Optional(
      Type.Array(V3DisruptionStopSchema, {
        description: 'Stop relevant to a disruption (if applicable)',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Headline title summarising disruption information' }),
    ),
    to_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time at which disruption ends, in ISO 8601 UTC format (returns null if unknown)',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'URL of relevant article on PTV website' })),
  },
  { ref: 'V3.Disruption' },
)

export type V3Disruption = Static<typeof V3DisruptionSchema>

export const V3DepartureSchema = Type.Object(
  {
    at_platform: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
      }),
    ),
    departure_sequence: Type.Optional(
      Type.Integer({
        description:
          'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
      }),
    ),
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    disruption_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Disruption information identifier(s)' }),
    ),
    estimated_departure_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Real-time estimate of departure time and date in ISO 8601 UTC format',
      }),
    ),
    flags: Type.Optional(
      Type.String({
        description:
          'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
      }),
    ),
    platform_number: Type.Optional(
      Type.String({
        description:
          'Platform number at stop (metropolitan train only; returns null for other modes)',
      }),
    ),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    run_id: Type.Optional(
      Type.Integer({
        description:
          'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
        readOnly: true,
      }),
    ),
    run_ref: Type.Optional(
      Type.String({ description: 'Alphanumeric trip/service run identifier' }),
    ),
    scheduled_departure_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
      }),
    ),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
  },
  { ref: 'V3.Departure' },
)

export type V3Departure = Static<typeof V3DepartureSchema>

export const V3BulkDeparturesRouteDirectionResponseSchema = Type.Object(
  {
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    direction_name: Type.Optional(Type.String({ description: 'Name of direction of travel' })),
    route_id: Type.Optional(Type.String({ description: 'Route identifier' })),
  },
  { ref: 'V3.BulkDeparturesRouteDirectionResponse' },
)

export type V3BulkDeparturesRouteDirectionResponse = Static<
  typeof V3BulkDeparturesRouteDirectionResponseSchema
>

export const V3BulkDeparturesUpdateResponseSchema = Type.Object(
  {
    departures: Type.Optional(
      Type.Array(V3DepartureSchema, { description: 'Timetabled and real-time service departures' }),
    ),
    requested_route_direction: Type.Optional(V3BulkDeparturesRouteDirectionResponseSchema),
    route_direction: Type.Optional(V3BulkDeparturesRouteDirectionResponseSchema),
    route_direction_status: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'The status of the route direction (changed | unchanged).\r\n            If changed, requests should change the requested_route_direction for the route_direction supplied.',
      }),
    ),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
  },
  { ref: 'V3.BulkDeparturesUpdateResponse' },
)

export type V3BulkDeparturesUpdateResponse = Static<typeof V3BulkDeparturesUpdateResponseSchema>

export const V3VehicleDescriptorSchema = Type.Object(
  {
    air_conditioned: Type.Optional(
      Type.Boolean({
        description:
          'Indicator if vehicle is air conditioned. May be null. Only available for some tram runs.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Vehicle description such as "6 Car Comeng", "6 Car Xtrapolis", "3 Car Comeng", "6 Car Siemens", "3 Car Siemens". May be null/empty.\r\n            Only available for some metropolitan train runs.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Operator identifier of the vehicle such as "26094". May be null/empty. Only available for some tram and bus runs.',
      }),
    ),
    length: Type.Optional(
      Type.String({ description: 'The length of the vehicle. Applies to CIS - Metro Trains' }),
    ),
    low_floor: Type.Optional(
      Type.Boolean({
        description:
          'Indicator if vehicle has a low floor. May be null. Only available for some tram runs.',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          'Operator name of the vehicle such as "Metro Trains Melbourne", "Yarra Trams", "Ventura Bus Line", "CDC" or "Sita Bus Lines" . May be null/empty.\r\n            Only available for train, tram, v/line and some bus runs.',
      }),
    ),
    supplier: Type.Optional(Type.String({ description: 'Supplier of vehicle descriptor data.' })),
  },
  { ref: 'V3.VehicleDescriptor' },
)

export type V3VehicleDescriptor = Static<typeof V3VehicleDescriptorSchema>

export const V3VehiclePositionSchema = Type.Object(
  {
    bearing: Type.Optional(
      Type.Number({
        description:
          'Compass bearing of the vehicle when known, clockwise from True North, i.e., 0 is North and 90 is East. May be null.\r\n            Only available for some bus runs.',
      }),
    ),
    datetime_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the vehicle position data was supplied.',
      }),
    ),
    direction: Type.Optional(
      Type.String({ description: 'CIS - Metro Train Vehicle Location Direction' }),
    ),
    easting: Type.Optional(
      Type.Number({ description: 'CIS - Metro Train Vehicle Location Easting coordinate' }),
    ),
    expiry_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'CIS - Metro Train Vehicle Location data expiry time',
      }),
    ),
    latitude: Type.Optional(
      Type.Number({
        description:
          'Geographic coordinate of latitude of the vehicle when known. May be null.\r\n            Only available for some bus runs.',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description:
          'Geographic coordinate of longitude of the vehicle when known. \r\n            Only available for some bus runs.',
      }),
    ),
    northing: Type.Optional(
      Type.Number({ description: 'CIS - Metro Train Vehicle Location Northing coordinate' }),
    ),
    supplier: Type.Optional(Type.String({ description: 'Supplier of vehicle position data.' })),
  },
  { ref: 'V3.VehiclePosition' },
)

export type V3VehiclePosition = Static<typeof V3VehiclePositionSchema>

export const V3RunSchema = Type.Object(
  {
    destination_name: Type.Optional(Type.String({ description: 'Name of destination of run' })),
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    express_stop_count: Type.Optional(
      Type.Integer({
        description:
          'The number of remaining skipped/express stations for the run/service from a stop',
      }),
    ),
    final_stop_id: Type.Optional(Type.Integer({ description: 'stop_id of final stop of run' })),
    geopath: Type.Optional(Type.Array(V2ObjectSchema, { description: 'Geopath of the route' })),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    run_id: Type.Optional(
      Type.Integer({
        description:
          'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
        readOnly: true,
      }),
    ),
    run_ref: Type.Optional(
      Type.String({ description: 'Alphanumeric trip/service run identifier' }),
    ),
    run_sequence: Type.Optional(
      Type.Integer({
        description:
          'Chronological sequence of the trip/service run on the route in direction. Order ascendingly by this field to get chronological order (earliest first) of runs with the same route_id and direction_id.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status of metropolitan train run; returns "scheduled" for other modes',
      }),
    ),
    vehicle_descriptor: Type.Optional(V3VehicleDescriptorSchema),
    vehicle_position: Type.Optional(V3VehiclePositionSchema),
  },
  { ref: 'V3.Run' },
)

export type V3Run = Static<typeof V3RunSchema>

export const V3StatusSchema = Type.Object(
  {
    health: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'API system health status (0=offline, 1=online)',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'API Version number' })),
  },
  { ref: 'V3.Status' },
)

export type V3Status = Static<typeof V3StatusSchema>

export const V3BulkDeparturesStopResponseSchema = Type.Object(
  {
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    stop_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_suburb: Type.Optional(Type.String({ description: 'suburb of stop' })),
  },
  { ref: 'V3.BulkDeparturesStopResponse' },
)

export type V3BulkDeparturesStopResponse = Static<typeof V3BulkDeparturesStopResponseSchema>

export const V3BulkDeparturesResponseSchema = Type.Object(
  {
    directions: Type.Optional(
      Type.Array(V3DirectionSchema, { description: 'Directions of travel of route' }),
    ),
    disruptions: Type.Optional(
      Type.Record(Type.String(), V3DisruptionSchema, {
        description: 'Disruption information applicable to relevant routes or stops',
      }),
    ),
    responses: Type.Optional(
      Type.Array(V3BulkDeparturesUpdateResponseSchema, {
        description:
          'Contains departures for the requested stop and route(s). It includes details as to the route_direction and whether it is still valid.',
      }),
    ),
    routes: Type.Optional(
      Type.Array(V2ObjectSchema, {
        description:
          'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      }),
    ),
    runs: Type.Optional(
      Type.Array(V3RunSchema, { description: 'Individual trips/services of a route' }),
    ),
    status: Type.Optional(V3StatusSchema),
    stops: Type.Optional(
      Type.Record(Type.String(), V3BulkDeparturesStopResponseSchema, {
        description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
      }),
    ),
  },
  { ref: 'V3.BulkDeparturesResponse' },
)

export type V3BulkDeparturesResponse = Static<typeof V3BulkDeparturesResponseSchema>

export const V3DeparturesBroadParametersSchema = Type.Object(
  {
    date_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      }),
    ),
    direction_id: Type.Optional(
      Type.Integer({
        description:
          'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
      }),
    ),
    expand: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('All'),
          Type.Literal('Stop'),
          Type.Literal('Route'),
          Type.Literal('Run'),
          Type.Literal('Direction'),
          Type.Literal('Disruption'),
          Type.Literal('VehicleDescriptor'),
          Type.Literal('VehiclePosition'),
          Type.Literal('None'),
        ]),
        {
          description:
            'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
        },
      ),
    ),
    gtfs: Type.Optional(
      Type.Boolean({
        description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data',
      }),
    ),
    include_cancelled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      }),
    ),
    include_geopath: Type.Optional(
      Type.Boolean({ description: 'Indicates if the route geopath should be returned' }),
    ),
    look_backwards: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      }),
    ),
    max_results: Type.Optional(Type.Integer({ description: 'Maximum number of results returned' })),
    platform_numbers: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Filter by platform number at stop' }),
    ),
  },
  { ref: 'V3.DeparturesBroadParameters' },
)

export type V3DeparturesBroadParameters = Static<typeof V3DeparturesBroadParametersSchema>

export const V3StopModelSchema = Type.Object(
  {
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    stop_distance: Type.Optional(
      Type.Number({
        description:
          'Distance of stop from input location (in metres); returns 0 if no location is input',
      }),
    ),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    stop_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_sequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      }),
    ),
    stop_suburb: Type.Optional(Type.String({ description: 'suburb of stop' })),
  },
  { ref: 'V3.StopModel' },
)

export type V3StopModel = Static<typeof V3StopModelSchema>

export const V3DeparturesResponseSchema = Type.Object(
  {
    departures: Type.Optional(
      Type.Array(V3DepartureSchema, { description: 'Timetabled and real-time service departures' }),
    ),
    directions: Type.Optional(
      Type.Record(Type.String(), V3DirectionSchema, {
        description: 'Directions of travel of route',
      }),
    ),
    disruptions: Type.Optional(
      Type.Record(Type.String(), V3DisruptionSchema, {
        description: 'Disruption information applicable to relevant routes or stops',
      }),
    ),
    routes: Type.Optional(
      Type.Record(Type.String(), V2ObjectSchema, {
        description:
          'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      }),
    ),
    runs: Type.Optional(
      Type.Record(Type.String(), V3RunSchema, {
        description: 'Individual trips/services of a route',
      }),
    ),
    status: Type.Optional(V3StatusSchema),
    stops: Type.Optional(
      Type.Record(Type.String(), V3StopModelSchema, {
        description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
      }),
    ),
  },
  { ref: 'V3.DeparturesResponse' },
)

export type V3DeparturesResponse = Static<typeof V3DeparturesResponseSchema>

export const V3DeparturesSpecificParametersSchema = Type.Object(
  {
    date_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      }),
    ),
    direction_id: Type.Optional(
      Type.Integer({
        description:
          'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
      }),
    ),
    expand: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('All'),
          Type.Literal('Stop'),
          Type.Literal('Route'),
          Type.Literal('Run'),
          Type.Literal('Direction'),
          Type.Literal('Disruption'),
          Type.Literal('VehicleDescriptor'),
          Type.Literal('VehiclePosition'),
          Type.Literal('None'),
        ]),
        {
          description:
            'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
        },
      ),
    ),
    gtfs: Type.Optional(
      Type.Boolean({
        description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data',
      }),
    ),
    include_cancelled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      }),
    ),
    include_geopath: Type.Optional(
      Type.Boolean({ description: 'Indicates if the route geopath should be returned' }),
    ),
    look_backwards: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      }),
    ),
    max_results: Type.Optional(Type.Integer({ description: 'Maximum number of results returned' })),
  },
  { ref: 'V3.DeparturesSpecificParameters' },
)

export type V3DeparturesSpecificParameters = Static<typeof V3DeparturesSpecificParametersSchema>

export const V3DirectionWithDescriptionSchema = Type.Object(
  {
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    direction_name: Type.Optional(Type.String({ description: 'Name of direction of travel' })),
    route_direction_description: Type.Optional(Type.String()),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
  },
  { ref: 'V3.DirectionWithDescription' },
)

export type V3DirectionWithDescription = Static<typeof V3DirectionWithDescriptionSchema>

export const V3DirectionsResponseSchema = Type.Object(
  {
    directions: Type.Optional(
      Type.Array(V3DirectionWithDescriptionSchema, {
        description: 'Directions of travel of route',
      }),
    ),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.DirectionsResponse' },
)

export type V3DirectionsResponse = Static<typeof V3DirectionsResponseSchema>

export const V3DisruptionModeSchema = Type.Object(
  {
    disruption_mode: Type.Optional(Type.Integer({ description: 'Disruption mode identifier' })),
    disruption_mode_name: Type.Optional(Type.String({ description: 'Name of disruption mode' })),
  },
  { ref: 'V3.DisruptionMode' },
)

export type V3DisruptionMode = Static<typeof V3DisruptionModeSchema>

export const V3DisruptionModesResponseSchema = Type.Object(
  {
    disruption_modes: Type.Optional(
      Type.Array(V3DisruptionModeSchema, { description: 'Transport mode identifiers' }),
    ),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.DisruptionModesResponse' },
)

export type V3DisruptionModesResponse = Static<typeof V3DisruptionModesResponseSchema>

export const V3DisruptionResponseSchema = Type.Object(
  { disruption: Type.Optional(V3DisruptionSchema), status: Type.Optional(V3StatusSchema) },
  { ref: 'V3.DisruptionResponse' },
)

export type V3DisruptionResponse = Static<typeof V3DisruptionResponseSchema>

export const V3DisruptionsSchema = Type.Object(
  {
    ferry: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to ferry',
      }),
    ),
    general: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to multiple route_types',
      }),
    ),
    interstate_train: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to interstate train',
      }),
    ),
    metro_bus: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to metropolitan bus',
      }),
    ),
    metro_train: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to metropolitan train',
      }),
    ),
    metro_tram: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to metropolitan tram',
      }),
    ),
    night_bus: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to night bus',
      }),
    ),
    regional_bus: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to regional bus',
      }),
    ),
    regional_coach: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to V/Line coach',
      }),
    ),
    regional_train: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to V/Line train',
      }),
    ),
    school_bus: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to school bus',
      }),
    ),
    skybus: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to skybus',
      }),
    ),
    taxi: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to taxi',
      }),
    ),
    telebus: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Subset of disruption information applicable to telebus services',
      }),
    ),
  },
  { ref: 'V3.Disruptions' },
)

export type V3Disruptions = Static<typeof V3DisruptionsSchema>

export const V3DisruptionsResponseSchema = Type.Object(
  { disruptions: Type.Optional(V3DisruptionsSchema), status: Type.Optional(V3StatusSchema) },
  { ref: 'V3.DisruptionsResponse' },
)

export type V3DisruptionsResponse = Static<typeof V3DisruptionsResponseSchema>

export const V3DynamoDbTimetableSchema = Type.Object(
  {
    applicable_local_date: Type.Optional(
      Type.String({ description: 'Formated date string of applicable date', readOnly: true }),
    ),
    exists: Type.Optional(
      Type.Boolean({
        description:
          'True if the named table has been created in DynamoDB (i.e. at least one departure record has been loaded),\r\n            or false if there are no records for this date and transport type.',
      }),
    ),
    parser_mapping_version: Type.Optional(
      Type.String({ description: 'Diva Mapping Version used to load Parser into DynamoDB' }),
    ),
    parser_version: Type.Optional(Type.Integer({ description: 'Parser verison' })),
    pt_mapping_version: Type.Optional(
      Type.String({ description: 'Diva Mapping Version used to load PT into DynamoDB' }),
    ),
    pt_version: Type.Optional(Type.Integer({ description: 'PT version' })),
    table_name: Type.Optional(
      Type.String({ description: 'Name of corresponding table in DynamoDB.' }),
    ),
    transport_type: Type.Optional(
      Type.Union(
        [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        { description: 'A.k.a. Transport Mode (e.g. Train, Tram, Bus, V/Line, Nightrider)' },
      ),
    ),
  },
  { ref: 'V3.DynamoDbTimetable' },
)

export type V3DynamoDbTimetable = Static<typeof V3DynamoDbTimetableSchema>

export const V3DynamoDbTimetablesReponseSchema = Type.Object(
  {
    status: Type.Optional(V3StatusSchema),
    timetables: Type.Optional(Type.Array(V3DynamoDbTimetableSchema)),
  },
  { ref: 'V3.DynamoDbTimetablesReponse' },
)

export type V3DynamoDbTimetablesReponse = Static<typeof V3DynamoDbTimetablesReponseSchema>

export const V3ErrorResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Error message' })),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.ErrorResponse', description: 'An error response' },
)

export type V3ErrorResponse = Static<typeof V3ErrorResponseSchema>

export const V3FareEstimateResponseSchema = Type.Any({ ref: 'V3.FareEstimateResponse' })

export type V3FareEstimateResponse = Static<typeof V3FareEstimateResponseSchema>

export const V3GenerateDivaMappingResponseSchema = Type.Object(
  {
    mapping_version: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.GenerateDivaMappingResponse' },
)

export type V3GenerateDivaMappingResponse = Static<typeof V3GenerateDivaMappingResponseSchema>

export const V3OutletSchema = Type.Object(
  {
    outlet_business: Type.Optional(Type.String({ description: 'The business name of the outlet' })),
    outlet_business_hour_fri: Type.Optional(
      Type.String({ description: 'The business hours on Friday' }),
    ),
    outlet_business_hour_mon: Type.Optional(
      Type.String({ description: 'The business hours on Monday' }),
    ),
    outlet_business_hour_sat: Type.Optional(
      Type.String({ description: 'The business hours on Saturday' }),
    ),
    outlet_business_hour_sun: Type.Optional(
      Type.String({ description: 'The business hours on Sunday' }),
    ),
    outlet_business_hour_thur: Type.Optional(
      Type.String({ description: 'The business hours on Thursday' }),
    ),
    outlet_business_hour_tue: Type.Optional(
      Type.String({ description: 'The business hours on Tuesday' }),
    ),
    outlet_business_hour_wed: Type.Optional(
      Type.String({ description: 'The business hours on Wednesday' }),
    ),
    outlet_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at outlet' }),
    ),
    outlet_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at outlet' }),
    ),
    outlet_name: Type.Optional(Type.String({ description: 'The location name of the outlet' })),
    outlet_notes: Type.Optional(
      Type.String({
        description:
          "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
      }),
    ),
    outlet_postcode: Type.Optional(Type.Integer({ description: 'The postcode for the outlet' })),
    outlet_slid_spid: Type.Optional(Type.String({ description: 'The SLID / SPID' })),
    outlet_suburb: Type.Optional(
      Type.String({ description: 'The city/municipality the outlet is in' }),
    ),
  },
  { ref: 'V3.Outlet' },
)

export type V3Outlet = Static<typeof V3OutletSchema>

export const V3OutletGeolocationSchema = Type.Object(
  {
    outlet_business: Type.Optional(Type.String({ description: 'The business name of the outlet' })),
    outlet_business_hour_fri: Type.Optional(
      Type.String({ description: 'The business hours on Friday' }),
    ),
    outlet_business_hour_mon: Type.Optional(
      Type.String({ description: 'The business hours on Monday' }),
    ),
    outlet_business_hour_sat: Type.Optional(
      Type.String({ description: 'The business hours on Saturday' }),
    ),
    outlet_business_hour_sun: Type.Optional(
      Type.String({ description: 'The business hours on Sunday' }),
    ),
    outlet_business_hour_thur: Type.Optional(
      Type.String({ description: 'The business hours on Thursday' }),
    ),
    outlet_business_hour_tue: Type.Optional(
      Type.String({ description: 'The business hours on Tuesday' }),
    ),
    outlet_business_hour_wed: Type.Optional(
      Type.String({ description: 'The business hours on Wednesday' }),
    ),
    outlet_distance: Type.Optional(
      Type.Number({
        description:
          'Distance of outlet from input location (in metres); returns 0 if no location is input',
      }),
    ),
    outlet_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at outlet' }),
    ),
    outlet_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at outlet' }),
    ),
    outlet_name: Type.Optional(Type.String({ description: 'The location name of the outlet' })),
    outlet_notes: Type.Optional(
      Type.String({
        description:
          "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
      }),
    ),
    outlet_postcode: Type.Optional(Type.Integer({ description: 'The postcode for the outlet' })),
    outlet_slid_spid: Type.Optional(Type.String({ description: 'The SLID / SPID' })),
    outlet_suburb: Type.Optional(
      Type.String({ description: 'The city/municipality the outlet is in' }),
    ),
  },
  { ref: 'V3.OutletGeolocation' },
)

export type V3OutletGeolocation = Static<typeof V3OutletGeolocationSchema>

export const V3OutletGeolocationParametersSchema = Type.Object(
  {
    max_distance: Type.Optional(
      Type.Number({
        description:
          'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters (default = 300)',
      }),
    ),
    max_results: Type.Optional(
      Type.Integer({ description: 'Maximum number of results returned (default = 30)' }),
    ),
  },
  { ref: 'V3.OutletGeolocationParameters' },
)

export type V3OutletGeolocationParameters = Static<typeof V3OutletGeolocationParametersSchema>

export const V3OutletGeolocationResponseSchema = Type.Object(
  {
    outlets: Type.Optional(
      Type.Array(V3OutletGeolocationSchema, { description: 'myki ticket outlets' }),
    ),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.OutletGeolocationResponse' },
)

export type V3OutletGeolocationResponse = Static<typeof V3OutletGeolocationResponseSchema>

export const V3OutletParametersSchema = Type.Object(
  {
    max_results: Type.Optional(
      Type.Integer({ description: 'Maximum number of results returned (default = 30)' }),
    ),
  },
  { ref: 'V3.OutletParameters' },
)

export type V3OutletParameters = Static<typeof V3OutletParametersSchema>

export const V3OutletResponseSchema = Type.Object(
  {
    outlets: Type.Optional(Type.Array(V3OutletSchema, { description: 'myki ticket outlets' })),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.OutletResponse' },
)

export type V3OutletResponse = Static<typeof V3OutletResponseSchema>

export const V3PatternDepartureSchema = Type.Object(
  {
    at_platform: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
      }),
    ),
    departure_sequence: Type.Optional(
      Type.Integer({
        description:
          'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
      }),
    ),
    direction_id: Type.Optional(Type.Integer({ description: 'Direction of travel identifier' })),
    disruption_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Disruption information identifier(s)' }),
    ),
    estimated_departure_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Real-time estimate of departure time and date in ISO 8601 UTC format',
      }),
    ),
    flags: Type.Optional(
      Type.String({
        description:
          'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
      }),
    ),
    platform_number: Type.Optional(
      Type.String({
        description:
          'Platform number at stop (metropolitan train only; returns null for other modes)',
      }),
    ),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    run_id: Type.Optional(
      Type.Integer({
        description:
          'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
        readOnly: true,
      }),
    ),
    run_ref: Type.Optional(
      Type.String({ description: 'Alphanumeric trip/service run identifier' }),
    ),
    scheduled_departure_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
      }),
    ),
    skipped_stops: Type.Optional(
      Type.Array(V3StopModelSchema, {
        description: 'The stops to be skipped following the current departure in order.',
      }),
    ),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
  },
  { ref: 'V3.PatternDeparture' },
)

export type V3PatternDeparture = Static<typeof V3PatternDepartureSchema>

export const V3ResultOutletSchema = Type.Object(
  {
    outlet_business: Type.Optional(Type.String({ description: 'The business name of the outlet' })),
    outlet_business_hour_fri: Type.Optional(
      Type.String({ description: 'The business hours on Friday' }),
    ),
    outlet_business_hour_mon: Type.Optional(
      Type.String({ description: 'The business hours on Monday' }),
    ),
    outlet_business_hour_sat: Type.Optional(
      Type.String({ description: 'The business hours on Saturday' }),
    ),
    outlet_business_hour_sun: Type.Optional(
      Type.String({ description: 'The business hours on Sunday' }),
    ),
    outlet_business_hour_thur: Type.Optional(
      Type.String({ description: 'The business hours on Thursday' }),
    ),
    outlet_business_hour_tue: Type.Optional(
      Type.String({ description: 'The business hours on Tuesday' }),
    ),
    outlet_business_hour_wed: Type.Optional(
      Type.String({ description: 'The business hours on Wednesday' }),
    ),
    outlet_distance: Type.Optional(
      Type.Number({
        description:
          'Distance of outlet from input location (in metres); returns 0 if no location is input',
      }),
    ),
    outlet_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at outlet' }),
    ),
    outlet_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at outlet' }),
    ),
    outlet_name: Type.Optional(Type.String({ description: 'The location name of the outlet' })),
    outlet_notes: Type.Optional(
      Type.String({
        description:
          "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
      }),
    ),
    outlet_postcode: Type.Optional(Type.Integer({ description: 'The postcode for the outlet' })),
    outlet_slid_spid: Type.Optional(Type.String({ description: 'The SLID / SPID' })),
    outlet_suburb: Type.Optional(
      Type.String({ description: 'The city/municipality the outlet is in' }),
    ),
  },
  { ref: 'V3.ResultOutlet' },
)

export type V3ResultOutlet = Static<typeof V3ResultOutletSchema>

export const V3RouteServiceStatusSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'V3.RouteServiceStatus' },
)

export type V3RouteServiceStatus = Static<typeof V3RouteServiceStatusSchema>

export const V3ResultRouteSchema = Type.Object(
  {
    route_gtfs_id: Type.Optional(Type.String({ description: 'GTFS Identifer of the route' })),
    route_id: Type.Optional(Type.Integer({ description: 'Route identifier' })),
    route_name: Type.Optional(Type.String({ description: 'Name of route' })),
    route_number: Type.Optional(
      Type.String({ description: 'Route number presented to public (nb. not route_id)' }),
    ),
    route_service_status: Type.Optional(V3RouteServiceStatusSchema),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
  },
  { ref: 'V3.ResultRoute' },
)

export type V3ResultRoute = Static<typeof V3ResultRouteSchema>

export const V3ResultStopSchema = Type.Object(
  {
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    routes: Type.Optional(
      Type.Array(V3ResultRouteSchema, {
        description: 'List of routes travelling through the stop',
      }),
    ),
    stop_distance: Type.Optional(
      Type.Number({
        description:
          'Distance of stop from input location (in metres); returns 0 if no location is input',
      }),
    ),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    stop_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_sequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      }),
    ),
    stop_suburb: Type.Optional(Type.String({ description: 'suburb of stop' })),
  },
  { ref: 'V3.ResultStop' },
)

export type V3ResultStop = Static<typeof V3ResultStopSchema>

export const V3RouteDeparturesSpecificParametersSchema = Type.Object(
  {
    date_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      }),
    ),
    expand: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('All'),
          Type.Literal('Stop'),
          Type.Literal('Route'),
          Type.Literal('Run'),
          Type.Literal('Direction'),
          Type.Literal('Disruption'),
          Type.Literal('VehicleDescriptor'),
          Type.Literal('VehiclePosition'),
          Type.Literal('None'),
        ]),
        {
          description:
            'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
        },
      ),
    ),
    include_cancelled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      }),
    ),
    include_geopath: Type.Optional(
      Type.Boolean({ description: 'Indicates if the route geopath should be returned' }),
    ),
    look_backwards: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      }),
    ),
    max_results: Type.Optional(Type.Integer({ description: 'Maximum number of results returned' })),
    scheduled_timetables: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, all timetable information returned by Chronos will be sourced from the scheduled timetables,\r\n            while when set to false (default state), the operational timetables will be used where available.',
      }),
    ),
    train_scheduled_timetables: Type.Optional(
      Type.Boolean({ description: 'DEPRECATED - use `scheduled_timetables` instead' }),
    ),
  },
  { ref: 'V3.RouteDeparturesSpecificParameters' },
)

export type V3RouteDeparturesSpecificParameters = Static<
  typeof V3RouteDeparturesSpecificParametersSchema
>

export const V3RouteResponseSchema = Type.Object(
  { route: Type.Optional(V2ObjectSchema), status: Type.Optional(V3StatusSchema) },
  { ref: 'V3.RouteResponse' },
)

export type V3RouteResponse = Static<typeof V3RouteResponseSchema>

export const V3RouteTypeSchema = Type.Object(
  {
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    route_type_name: Type.Optional(Type.String({ description: 'Name of transport mode' })),
  },
  { ref: 'V3.RouteType' },
)

export type V3RouteType = Static<typeof V3RouteTypeSchema>

export const V3RouteTypesResponseSchema = Type.Object(
  {
    route_types: Type.Optional(
      Type.Array(V3RouteTypeSchema, { description: 'Transport mode identifiers' }),
    ),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.RouteTypesResponse' },
)

export type V3RouteTypesResponse = Static<typeof V3RouteTypesResponseSchema>

export const V3RunResponseSchema = Type.Object(
  { run: Type.Optional(V3RunSchema), status: Type.Optional(V3StatusSchema) },
  { ref: 'V3.RunResponse' },
)

export type V3RunResponse = Static<typeof V3RunResponseSchema>

export const V3RunsResponseSchema = Type.Object(
  {
    runs: Type.Optional(
      Type.Array(V3RunSchema, { description: 'Individual trips/services of a route' }),
    ),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.RunsResponse' },
)

export type V3RunsResponse = Static<typeof V3RunsResponseSchema>

export const V3SearchParametersSchema = Type.Object(
  {
    include_addresses: Type.Optional(
      Type.Boolean({ description: 'Placeholder for future development; currently unavailable' }),
    ),
    include_outlets: Type.Optional(
      Type.Boolean({
        description: 'Indicates if outlets will be returned in response (default = true)',
      }),
    ),
    latitude: Type.Optional(
      Type.Number({ description: 'Filter by geographic coordinate of latitude' }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'Filter by geographic coordinate of longitude' }),
    ),
    match_route_by_suburb: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to find routes by suburbs in the search term (default = true)',
      }),
    ),
    match_stop_by_gtfs_stop_id: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to search for stops according to a metlink stop ID (default = false)',
      }),
    ),
    match_stop_by_suburb: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to find stops by suburbs in the search term (default = true)',
      }),
    ),
    max_distance: Type.Optional(
      Type.Number({
        description:
          'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters',
      }),
    ),
    route_types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
        ]),
        {
          description:
            'Filter by route_type; values returned via RouteTypes API (note: stops and routes are ordered by route_types specified)',
        },
      ),
    ),
  },
  { ref: 'V3.SearchParameters' },
)

export type V3SearchParameters = Static<typeof V3SearchParametersSchema>

export const V3SearchResultSchema = Type.Object(
  {
    outlets: Type.Optional(
      Type.Array(V3ResultOutletSchema, { description: 'myki ticket outlets' }),
    ),
    routes: Type.Optional(
      Type.Array(V3ResultRouteSchema, {
        description:
          'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      }),
    ),
    status: Type.Optional(V3StatusSchema),
    stops: Type.Optional(
      Type.Array(V3ResultStopSchema, {
        description:
          'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
      }),
    ),
  },
  { ref: 'V3.SearchResult' },
)

export type V3SearchResult = Static<typeof V3SearchResultSchema>

export const V3SiriReferenceDataDetailSchema = Type.Object(
  {
    direction_id: Type.Optional(Type.Integer()),
    route_id: Type.Optional(Type.Integer()),
    route_number_short: Type.Optional(Type.String({ description: 'Route number' })),
    route_type: Type.Optional(Type.Integer()),
    tracking_supplier_id: Type.Optional(
      Type.Integer({ description: 'Authority (Upstream SIRI provider) of a route and direction' }),
    ),
  },
  { ref: 'V3.SiriReferenceDataDetail' },
)

export type V3SiriReferenceDataDetail = Static<typeof V3SiriReferenceDataDetailSchema>

export const V3SiriStopsRefsDictionarySchema = Type.Object(
  {
    stop_point_refs: Type.Optional(
      Type.Record(Type.String(), V3SiriReferenceDataDetailSchema, { readOnly: true }),
    ),
    unmatched_stop_point_refs: Type.Optional(
      Type.Record(Type.String(), Type.String(), { readOnly: true }),
    ),
  },
  { ref: 'V3.SiriStopsRefsDictionary' },
)

export type V3SiriStopsRefsDictionary = Static<typeof V3SiriStopsRefsDictionarySchema>

export const V3SiriDirectionRefsDictionarySchema = Type.Object(
  {
    direction_refs: Type.Optional(
      Type.Record(Type.String(), V3SiriStopsRefsDictionarySchema, { readOnly: true }),
    ),
  },
  { ref: 'V3.SiriDirectionRefsDictionary' },
)

export type V3SiriDirectionRefsDictionary = Static<typeof V3SiriDirectionRefsDictionarySchema>

export const V3SiriDownstreamSubscriptionTopicSchema = Type.Object(
  {
    direction_ref: Type.Optional(
      Type.Union([
        Type.Literal(1),
        Type.Literal(2),
        Type.Literal(5),
        Type.Literal(10),
        Type.Literal(16),
        Type.Literal(32),
        Type.Literal(65),
        Type.Literal(130),
      ]),
    ),
    line_ref: Type.Optional(Type.String()),
    route_type: Type.Optional(
      Type.Union([
        Type.Literal(0),
        Type.Literal(1),
        Type.Literal(2),
        Type.Literal(3),
        Type.Literal(4),
      ]),
    ),
  },
  { ref: 'V3.SiriDownstreamSubscriptionTopic' },
)

export type V3SiriDownstreamSubscriptionTopic = Static<
  typeof V3SiriDownstreamSubscriptionTopicSchema
>

export const V3SiriDownstreamSubscriptionSchema = Type.Object(
  {
    consumer_address: Type.Optional(Type.String()),
    initial_termination_time: Type.Optional(Type.String({ format: 'date-time' })),
    message_type: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    preview_interval: Type.Optional(Type.String()),
    siri_format: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    siri_version: Type.Optional(Type.String({ pattern: '1.3|2.0' })),
    subscriber_ref: Type.Optional(Type.String()),
    subscription_ref: Type.Optional(Type.String()),
    topics: Type.Optional(Type.Array(V3SiriDownstreamSubscriptionTopicSchema)),
    validity_period_end: Type.Optional(Type.String({ format: 'date-time' })),
    validity_period_start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'V3.SiriDownstreamSubscription' },
)

export type V3SiriDownstreamSubscription = Static<typeof V3SiriDownstreamSubscriptionSchema>

export const V3SiriDownstreamSubscriptionDeleteRequestSchema = Type.Object(
  {
    subscriber_ref: Type.String({ description: 'Siri Subscriber Ref' }),
    subscription_ref: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Siri Subscription Reference(s) - Unique to a Subscriber Ref.\r\n            If `null`, then all subscriptions will be terminated for the referenced Subscriber.',
      }),
    ),
  },
  { ref: 'V3.SiriDownstreamSubscriptionDeleteRequest' },
)

export type V3SiriDownstreamSubscriptionDeleteRequest = Static<
  typeof V3SiriDownstreamSubscriptionDeleteRequestSchema
>

export const V3SiriDownstreamSubscriptionResponseSchema = Type.Object(
  {
    valid_until: Type.Optional(
      Type.String({ format: 'date-time', description: 'The Data Horizon of Chronos' }),
    ),
  },
  { ref: 'V3.SiriDownstreamSubscriptionResponse' },
)

export type V3SiriDownstreamSubscriptionResponse = Static<
  typeof V3SiriDownstreamSubscriptionResponseSchema
>

export const V3SiriSubscriptionTopicSchema = Type.Object(
  {
    direction_ref: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(5),
          Type.Literal(10),
          Type.Literal(16),
          Type.Literal(32),
          Type.Literal(65),
          Type.Literal(130),
        ],
        {
          description:
            'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
        },
      ),
    ),
    line_ref: Type.String({ description: 'Siri LineRef' }),
    route_type: Type.Union(
      [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
      { description: 'Route Type eg. 0 (Train) 1 (Tram) 2 (Bus) 3 (Vline) 4 (NightRider)' },
    ),
  },
  { ref: 'V3.SiriSubscriptionTopic' },
)

export type V3SiriSubscriptionTopic = Static<typeof V3SiriSubscriptionTopicSchema>

export const V3SiriEstimatedTimetableSubscriptionRequestSchema = Type.Object(
  {
    consumer_address: Type.String({
      description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
    }),
    initial_termination_time: Type.String({
      format: 'date-time',
      description: 'Siri Initial Termination Time - Expiry of the subscription',
    }),
    preview_interval: Type.String({ description: 'Siri Preview Interval' }),
    siri_format: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description: "Siri Message Format 'xml' or 'json'",
    }),
    siri_version: Type.String({
      pattern: '1.3|2.0',
      description: "Siri Message Version '1.3' or '2.0'",
    }),
    subscriber_ref: Type.String({ description: 'Siri Subscriber Ref' }),
    subscription_ref: Type.String({
      description: 'Siri Subscription Ref - Unique to a Subscriber Ref',
    }),
    topics: Type.Array(V3SiriSubscriptionTopicSchema),
  },
  { ref: 'V3.SiriEstimatedTimetableSubscriptionRequest' },
)

export type V3SiriEstimatedTimetableSubscriptionRequest = Static<
  typeof V3SiriEstimatedTimetableSubscriptionRequestSchema
>

export const V3SiriLineRefSchema = Type.Object(
  {
    direction_ref: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(5),
          Type.Literal(10),
          Type.Literal(16),
          Type.Literal(32),
          Type.Literal(65),
          Type.Literal(130),
        ],
        {
          description:
            'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
        },
      ),
    ),
    line_ref: Type.String({ description: 'Siri LineRef' }),
  },
  { ref: 'V3.SiriLineRef' },
)

export type V3SiriLineRef = Static<typeof V3SiriLineRefSchema>

export const V3SiriLineRefDirectionRefStopPointRefSchema = Type.Object(
  {
    direction_ref: Type.Union(
      [
        Type.Literal(1),
        Type.Literal(2),
        Type.Literal(5),
        Type.Literal(10),
        Type.Literal(16),
        Type.Literal(32),
        Type.Literal(65),
        Type.Literal(130),
      ],
      {
        description:
          'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
      },
    ),
    line_ref: Type.String({ description: 'Siri LineRef' }),
    stop_point_ref: Type.Integer({ description: 'Siri StopPointRef' }),
  },
  { ref: 'V3.SiriLineRefDirectionRefStopPointRef' },
)

export type V3SiriLineRefDirectionRefStopPointRef = Static<
  typeof V3SiriLineRefDirectionRefStopPointRefSchema
>

export const V3SiriLineRefDirectionRefsDictionarySchema = Type.Object(
  {
    direction_refs: Type.Optional(
      Type.Record(Type.String(), Type.Array(V3SiriReferenceDataDetailSchema)),
    ),
    unmatched_direction_refs: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'V3.SiriLineRefDirectionRefsDictionary' },
)

export type V3SiriLineRefDirectionRefsDictionary = Static<
  typeof V3SiriLineRefDirectionRefsDictionarySchema
>

export const V3SiriLineRefMappingsResponseSchema = Type.Object(
  {
    line_refs: Type.Optional(
      Type.Record(Type.String(), V3SiriLineRefDirectionRefsDictionarySchema),
    ),
    mapping_version: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(V3StatusSchema),
  },
  { ref: 'V3.SiriLineRefMappingsResponse' },
)

export type V3SiriLineRefMappingsResponse = Static<typeof V3SiriLineRefMappingsResponseSchema>

export const V3SiriLineRefsRequestSchema = Type.Object(
  {
    line_refs: Type.Optional(Type.Array(V3SiriLineRefSchema)),
    mapping_version: Type.String({
      description:
        'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
    }),
  },
  { ref: 'V3.SiriLineRefsRequest' },
)

export type V3SiriLineRefsRequest = Static<typeof V3SiriLineRefsRequestSchema>

export const V3SiriProductionTimetableSubscriptionRequestSchema = Type.Object(
  {
    consumer_address: Type.String({
      description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
    }),
    end_time: Type.String({
      format: 'date-time',
      description: 'Siri End Time of the Validity Period',
    }),
    initial_termination_time: Type.String({
      format: 'date-time',
      description: 'Siri Initial Termination Time - Expiry of the subscription',
    }),
    siri_format: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description: "Siri Message Format 'xml' or 'json'",
    }),
    siri_version: Type.String({
      pattern: '1.3|2.0',
      description: "Siri Message Version '1.3' or '2.0'",
    }),
    start_time: Type.String({
      format: 'date-time',
      description: 'Siri Start Time of the Validity Period',
    }),
    subscriber_ref: Type.String({ description: 'Siri Subscriber Ref' }),
    subscription_ref: Type.String({
      description: 'Siri Subscription Ref - Unique to a Subscriber Ref',
    }),
    topics: Type.Array(V3SiriSubscriptionTopicSchema),
  },
  { ref: 'V3.SiriProductionTimetableSubscriptionRequest' },
)

export type V3SiriProductionTimetableSubscriptionRequest = Static<
  typeof V3SiriProductionTimetableSubscriptionRequestSchema
>

export const V3StopPointSchema = Type.Object(
  { stop_id: Type.Optional(Type.Integer()) },
  { ref: 'V3.StopPoint' },
)

export type V3StopPoint = Static<typeof V3StopPointSchema>

export const V3SiriReferenceDataMappingsResponseSchema = Type.Object(
  {
    line_refs: Type.Optional(
      Type.Record(Type.String(), V3SiriDirectionRefsDictionarySchema, {
        description: 'SIRI LineRef',
        readOnly: true,
      }),
    ),
    mapping_version: Type.Optional(Type.String({ readOnly: true })),
    status: Type.Optional(V3StatusSchema),
    stop_point_refs: Type.Optional(
      Type.Record(Type.String(), V3StopPointSchema, { readOnly: true }),
    ),
  },
  { ref: 'V3.SiriReferenceDataMappingsResponse' },
)

export type V3SiriReferenceDataMappingsResponse = Static<
  typeof V3SiriReferenceDataMappingsResponseSchema
>

export const V3SiriReferenceDataRequestSchema = Type.Object(
  {
    date_utc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      }),
    ),
    line_refs: Type.Array(V3SiriLineRefDirectionRefStopPointRefSchema),
    mapping_version: Type.String({
      description:
        'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
    }),
    stop_point_refs: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Siri StopPointRef' }),
    ),
  },
  { ref: 'V3.SiriReferenceDataRequest' },
)

export type V3SiriReferenceDataRequest = Static<typeof V3SiriReferenceDataRequestSchema>

export const V3StopAccessibilityWheelchairSchema = Type.Object(
  {
    accessible_ramp: Type.Optional(Type.Boolean()),
    low_ticket_counter: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is at least one low ticket counter at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      }),
    ),
    manouvering: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is a space for mobility device to board on or off a transport mode',
      }),
    ),
    parking: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is at least one accessible parking spot at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      }),
    ),
    raised_platform: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is a raised platform to board a train' }),
    ),
    raised_platform_shelther: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is shelter near the raised platform' }),
    ),
    ramp: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are ramps (&lt;1:14) at the stop/platform' }),
    ),
    secondary_path: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there is a path beyond the stop which is accessible',
      }),
    ),
    steep_ramp: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are ramps (&gt;1:14) at the stop/platform' }),
    ),
    telephone: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is at least one accessible telephone at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      }),
    ),
    toilet: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is at least one accessible toilet at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      }),
    ),
  },
  { ref: 'V3.StopAccessibilityWheelchair' },
)

export type V3StopAccessibilityWheelchair = Static<typeof V3StopAccessibilityWheelchairSchema>

export const V3StopAccessibilitySchema = Type.Object(
  {
    audio_customer_information: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is at least one audio customer information at the stop/platform',
      }),
    ),
    escalator: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there is at least one accessible escalator at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      }),
    ),
    hearing_loop: Type.Optional(
      Type.Boolean({
        description: 'Indicates if there is a hearing loop facility at the stop/platform',
      }),
    ),
    lift: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is an elevator at the stop/platform' }),
    ),
    lighting: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is lighting at the stop' }),
    ),
    platform_number: Type.Optional(
      Type.Integer({
        description:
          'Indicates the platform number for xivic information (Platform 0 indicates general stop facilities)',
      }),
    ),
    stairs: Type.Optional(
      Type.Boolean({ description: 'Indicates if there are stairs available in the stop' }),
    ),
    stop_accessible: Type.Optional(
      Type.Boolean({ description: 'Indicates if the stop is accessible' }),
    ),
    tactile_ground_surface_indicator: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there are tactile tiles (also known as tactile ground surface indicators, or TGSIs) at the stop',
      }),
    ),
    waiting_room: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is a general waiting area at the stop' }),
    ),
    wheelchair: Type.Optional(V3StopAccessibilityWheelchairSchema),
  },
  { ref: 'V3.StopAccessibility' },
)

export type V3StopAccessibility = Static<typeof V3StopAccessibilitySchema>

export const V3StopAmenityDetailsSchema = Type.Object(
  {
    car_parking: Type.Optional(
      Type.String({ description: 'The number of free car parking spots at the stop' }),
    ),
    cctv: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if there are CCTV (i.e. closed circuit television) cameras at the stop',
      }),
    ),
    taxi_rank: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is a taxi rank at or near the stop' }),
    ),
    toilet: Type.Optional(
      Type.Boolean({ description: 'Indicates if there is a public toilet at or near the stop' }),
    ),
  },
  { ref: 'V3.StopAmenityDetails' },
)

export type V3StopAmenityDetails = Static<typeof V3StopAmenityDetailsSchema>

export const V3StopBasicSchema = Type.Object(
  { stop_id: Type.Optional(Type.Integer()), stop_name: Type.Optional(Type.String()) },
  { ref: 'V3.StopBasic' },
)

export type V3StopBasic = Static<typeof V3StopBasicSchema>

export const V3StopGpsSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
  },
  { ref: 'V3.StopGps' },
)

export type V3StopGps = Static<typeof V3StopGpsSchema>

export const V3StopLocationSchema = Type.Object(
  { gps: Type.Optional(V3StopGpsSchema) },
  { ref: 'V3.StopLocation' },
)

export type V3StopLocation = Static<typeof V3StopLocationSchema>

export const V3StopStaffingSchema = Type.Object(
  {
    fri_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    fri_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    fri_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    fri_pm_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    mon_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    mon_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    mon_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    mon_pm_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    ph_additional_text: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    ph_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    ph_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sat_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sat_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sat_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sat_pm_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sun_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sun_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sun_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    sun_pm_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    thu_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    thu_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    thu_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    thu_pm_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    tue_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    tue_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    tue_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    tue_pm_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    wed_am_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    wed_am_to: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    wed_pm_To: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
    wed_pm_from: Type.Optional(Type.String({ description: 'Stop staffing hours' })),
  },
  { ref: 'V3.StopStaffing' },
)

export type V3StopStaffing = Static<typeof V3StopStaffingSchema>

export const V3StopDetailsSchema = Type.Object(
  {
    disruption_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Disruption information identifier(s)' }),
    ),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    routes: Type.Optional(
      Type.Array(V2ObjectSchema, { description: 'Routes travelling through the stop' }),
    ),
    station_description: Type.Optional(
      Type.String({
        description: 'The definition applicable to the station_type; returns null for V/Line train',
      }),
    ),
    station_type: Type.Optional(
      Type.String({
        description:
          'Type of metropolitan train station (i.e. "Premium", "Host" or "Unstaffed" station); returns null for V/Line train',
      }),
    ),
    stop_accessibility: Type.Optional(V3StopAccessibilitySchema),
    stop_amenities: Type.Optional(V3StopAmenityDetailsSchema),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_location: Type.Optional(V3StopLocationSchema),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_staffing: Type.Optional(V3StopStaffingSchema),
  },
  { ref: 'V3.StopDetails' },
)

export type V3StopDetails = Static<typeof V3StopDetailsSchema>

export const V3StopGeosearchSchema = Type.Object(
  {
    disruption_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Disruption information identifier(s)' }),
    ),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    routes: Type.Optional(
      Type.Array(V2ObjectSchema, { description: 'List of routes travelling through the stop' }),
    ),
    stop_distance: Type.Optional(
      Type.Number({
        description:
          'Distance of stop from input location (in metres); returns 0 if no location is input',
      }),
    ),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    stop_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_sequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      }),
    ),
    stop_suburb: Type.Optional(Type.String({ description: 'suburb of stop' })),
  },
  { ref: 'V3.StopGeosearch' },
)

export type V3StopGeosearch = Static<typeof V3StopGeosearchSchema>

export const V3StopTicketSchema = Type.Object(
  {
    is_free_fare_zone: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the stop is inside the free fare zone' }),
    ),
    ticket_checks: Type.Optional(Type.Boolean()),
    ticket_machine: Type.Optional(Type.Boolean()),
    ticket_type: Type.Optional(
      Type.String({ description: 'Indicates the ticket type for the stop (myki, paper or both)' }),
    ),
    ticket_zones: Type.Optional(Type.Array(Type.Integer())),
    vline_reservation: Type.Optional(Type.Boolean()),
    zone: Type.Optional(Type.String({ description: 'Description of the zone' })),
  },
  { ref: 'V3.StopTicket' },
)

export type V3StopTicket = Static<typeof V3StopTicketSchema>

export const V3StopOnRouteSchema = Type.Object(
  {
    disruption_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Disruption information identifier(s)' }),
    ),
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    stop_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_sequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      }),
    ),
    stop_suburb: Type.Optional(Type.String({ description: 'suburb of stop' })),
    stop_ticket: Type.Optional(V3StopTicketSchema),
  },
  { ref: 'V3.StopOnRoute' },
)

export type V3StopOnRoute = Static<typeof V3StopOnRouteSchema>

export const V3StopResponseSchema = Type.Object(
  {
    disruptions: Type.Optional(
      Type.Record(Type.String(), V3DisruptionSchema, {
        description: 'Disruption information applicable to relevant routes or stops',
      }),
    ),
    status: Type.Optional(V3StatusSchema),
    stop: Type.Optional(V3StopDetailsSchema),
  },
  { ref: 'V3.StopResponse' },
)

export type V3StopResponse = Static<typeof V3StopResponseSchema>

export const V3StoppingPatternStopSchema = Type.Object(
  {
    route_type: Type.Optional(Type.Integer({ description: 'Transport mode identifier' })),
    stop_distance: Type.Optional(
      Type.Number({
        description:
          'Distance of stop from input location (in metres); returns 0 if no location is input',
      }),
    ),
    stop_id: Type.Optional(Type.Integer({ description: 'Stop identifier' })),
    stop_landmark: Type.Optional(Type.String({ description: 'Landmark in proximity of stop' })),
    stop_latitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of latitude at stop' }),
    ),
    stop_longitude: Type.Optional(
      Type.Number({ description: 'Geographic coordinate of longitude at stop' }),
    ),
    stop_name: Type.Optional(Type.String({ description: 'Name of stop' })),
    stop_sequence: Type.Optional(
      Type.Integer({
        description:
          'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      }),
    ),
    stop_suburb: Type.Optional(Type.String({ description: 'suburb of stop' })),
    stop_ticket: Type.Optional(V3StopTicketSchema),
  },
  { ref: 'V3.StoppingPatternStop' },
)

export type V3StoppingPatternStop = Static<typeof V3StoppingPatternStopSchema>

export const V3StoppingPatternSchema = Type.Object(
  {
    departures: Type.Optional(
      Type.Array(V3PatternDepartureSchema, {
        description: 'Timetabled and real-time service departures',
      }),
    ),
    directions: Type.Optional(
      Type.Record(Type.String(), V3DirectionSchema, {
        description: 'Directions of travel of route',
      }),
    ),
    disruptions: Type.Optional(
      Type.Array(V3DisruptionSchema, {
        description: 'Disruption information applicable to relevant routes or stops',
      }),
    ),
    routes: Type.Optional(
      Type.Record(Type.String(), V2ObjectSchema, {
        description:
          'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      }),
    ),
    runs: Type.Optional(
      Type.Record(Type.String(), V3RunSchema, {
        description: 'Individual trips/services of a route',
      }),
    ),
    status: Type.Optional(V3StatusSchema),
    stops: Type.Optional(
      Type.Record(Type.String(), V3StoppingPatternStopSchema, {
        description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
      }),
    ),
  },
  { ref: 'V3.StoppingPattern' },
)

export type V3StoppingPattern = Static<typeof V3StoppingPatternSchema>

export const V3StopsByDistanceResponseSchema = Type.Object(
  {
    disruptions: Type.Optional(
      Type.Record(Type.String(), V3DisruptionSchema, {
        description: 'Disruption information applicable to relevant routes or stops',
      }),
    ),
    status: Type.Optional(V3StatusSchema),
    stops: Type.Optional(
      Type.Array(V3StopGeosearchSchema, {
        description:
          'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
      }),
    ),
  },
  { ref: 'V3.StopsByDistanceResponse' },
)

export type V3StopsByDistanceResponse = Static<typeof V3StopsByDistanceResponseSchema>

export const V3StopsOnRouteResponseSchema = Type.Object(
  {
    disruptions: Type.Optional(
      Type.Record(Type.String(), V3DisruptionSchema, {
        description: 'Disruption information applicable to relevant routes or stops',
      }),
    ),
    geopath: Type.Optional(Type.Array(V2ObjectSchema, { description: 'GeoPath for the route' })),
    status: Type.Optional(V3StatusSchema),
    stops: Type.Optional(
      Type.Array(V3StopOnRouteSchema, {
        description:
          'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
      }),
    ),
  },
  { ref: 'V3.StopsOnRouteResponse' },
)

export type V3StopsOnRouteResponse = Static<typeof V3StopsOnRouteResponseSchema>
