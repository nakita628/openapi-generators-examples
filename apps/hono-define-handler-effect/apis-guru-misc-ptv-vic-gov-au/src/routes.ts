import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const V2ObjectSchema = Schema.Struct({})

export type V2Object = Schema.Schema.Type<typeof V2ObjectSchema>

export const V2VoidSchema = Schema.Struct({})

export type V2Void = Schema.Schema.Type<typeof V2VoidSchema>

export const V3StopDepartureRequestRouteDirectionSchema = Schema.Struct({
  direction_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'Direction of travel identifier; values returned by Directions API - v3/directions',
    }),
  ),
  direction_name: Schema.String.annotate({
    description: 'Name of direction of travel; values returned by Directions API - v3/directions',
  }),
  route_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of route; values returned by Routes API - v3/routes',
    }),
  ),
})

export type V3StopDepartureRequestRouteDirection = Schema.Schema.Type<
  typeof V3StopDepartureRequestRouteDirectionSchema
>

export const V3StopDepartureRequestSchema = Schema.Struct({
  gtfs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that stop_id parameter will accept "GTFS stop_id" data and route_directions[x].route_id parameters will accept route_gtfs_id data',
    }),
  ),
  max_results: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'Maximum number of results returned' }),
  ),
  route_directions: Schema.Array(V3StopDepartureRequestRouteDirectionSchema).annotate({
    description: 'The route directions to find departures for at this stop.',
  }),
  route_type: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4]).annotate({
      description: 'Number identifying transport mode; values returned via RouteTypes API',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'Identifier of stop; values returned by Stops API' }),
  ),
})

export type V3StopDepartureRequest = Schema.Schema.Type<typeof V3StopDepartureRequestSchema>

export const V3BulkDeparturesRequestSchema = Schema.Struct({
  date_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  expand: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'List objects to be returned in full (i.e. expanded) - options include: all, stop, route, run, direction, disruption, none',
    }),
  ),
  include_cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  requests: Schema.Array(V3StopDepartureRequestSchema).annotate({
    description: 'Collection of departure requests',
  }),
})

export type V3BulkDeparturesRequest = Schema.Schema.Type<typeof V3BulkDeparturesRequestSchema>

export const V3DirectionSchema = Schema.Struct({
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of direction of travel' }),
  ),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
})

export type V3Direction = Schema.Schema.Type<typeof V3DirectionSchema>

export const V3DisruptionDirectionSchema = Schema.Struct({
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of direction of travel' }),
  ),
  route_direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Route and direction of travel combination identifier',
    }),
  ),
  service_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time of service to which disruption applies, in 24 hour clock format (HH:MM:SS) AEDT/AEST; returns null if disruption applies to multiple (or no) services',
    }),
  ),
})

export type V3DisruptionDirection = Schema.Schema.Type<typeof V3DisruptionDirectionSchema>

export const V3DisruptionRouteSchema = Schema.Struct({
  direction: Schema.optionalKey(V3DisruptionDirectionSchema),
  route_gtfs_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'GTFS Identifer of the route' }),
  ),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  route_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of route' })),
  route_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Route number presented to public (i.e. not route_id)' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
})

export type V3DisruptionRoute = Schema.Schema.Type<typeof V3DisruptionRouteSchema>

export const V3DisruptionStopSchema = Schema.Struct({
  stop_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stop_name: Schema.optionalKey(Schema.String),
})

export type V3DisruptionStop = Schema.Schema.Type<typeof V3DisruptionStopSchema>

export const V3DisruptionSchema = Schema.Struct({
  colour: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the disruption' }),
  ),
  display_on_board: Schema.optionalKey(Schema.Boolean),
  display_status: Schema.optionalKey(Schema.Boolean),
  disruption_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Disruption information identifier' }),
  ),
  disruption_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of the disruption (e.g. "Planned", "Current")' }),
  ),
  disruption_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of disruption' }),
  ),
  from_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time at which disruption begins, in ISO 8601 UTC format' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time disruption information was last updated by PTV, in ISO 8601 UTC format',
    }),
  ),
  published_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time disruption information is published on PTV website, in ISO 8601 UTC format',
    }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(V3DisruptionRouteSchema).annotate({
      description: 'Route relevant to a disruption (if applicable)',
    }),
  ),
  stops: Schema.optionalKey(
    Schema.Array(V3DisruptionStopSchema).annotate({
      description: 'Stop relevant to a disruption (if applicable)',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Headline title summarising disruption information' }),
  ),
  to_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which disruption ends, in ISO 8601 UTC format (returns null if unknown)',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of relevant article on PTV website' }),
  ),
})

export type V3Disruption = Schema.Schema.Type<typeof V3DisruptionSchema>

export const V3DepartureSchema = Schema.Struct({
  at_platform: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
    }),
  ),
  departure_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
    }),
  ),
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  disruption_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Disruption information identifier(s)' }),
  ),
  estimated_departure_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Real-time estimate of departure time and date in ISO 8601 UTC format',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
    }),
  ),
  platform_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Platform number at stop (metropolitan train only; returns null for other modes)',
    }),
  ),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  run_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    }),
  ),
  run_ref: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alphanumeric trip/service run identifier' }),
  ),
  scheduled_departure_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
})

export type V3Departure = Schema.Schema.Type<typeof V3DepartureSchema>

export const V3BulkDeparturesRouteDirectionResponseSchema = Schema.Struct({
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of direction of travel' }),
  ),
  route_id: Schema.optionalKey(Schema.String.annotate({ description: 'Route identifier' })),
})

export type V3BulkDeparturesRouteDirectionResponse = Schema.Schema.Type<
  typeof V3BulkDeparturesRouteDirectionResponseSchema
>

export const V3BulkDeparturesUpdateResponseSchema = Schema.Struct({
  departures: Schema.optionalKey(
    Schema.Array(V3DepartureSchema).annotate({
      description: 'Timetabled and real-time service departures',
    }),
  ),
  requested_route_direction: Schema.optionalKey(V3BulkDeparturesRouteDirectionResponseSchema),
  route_direction: Schema.optionalKey(V3BulkDeparturesRouteDirectionResponseSchema),
  route_direction_status: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'The status of the route direction (changed | unchanged).\r\n            If changed, requests should change the requested_route_direction for the route_direction supplied.',
    }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
})

export type V3BulkDeparturesUpdateResponse = Schema.Schema.Type<
  typeof V3BulkDeparturesUpdateResponseSchema
>

export const V3VehicleDescriptorSchema = Schema.Struct({
  air_conditioned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicator if vehicle is air conditioned. May be null. Only available for some tram runs.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vehicle description such as "6 Car Comeng", "6 Car Xtrapolis", "3 Car Comeng", "6 Car Siemens", "3 Car Siemens". May be null/empty.\r\n            Only available for some metropolitan train runs.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operator identifier of the vehicle such as "26094". May be null/empty. Only available for some tram and bus runs.',
    }),
  ),
  length: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The length of the vehicle. Applies to CIS - Metro Trains',
    }),
  ),
  low_floor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicator if vehicle has a low floor. May be null. Only available for some tram runs.',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operator name of the vehicle such as "Metro Trains Melbourne", "Yarra Trams", "Ventura Bus Line", "CDC" or "Sita Bus Lines" . May be null/empty.\r\n            Only available for train, tram, v/line and some bus runs.',
    }),
  ),
  supplier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Supplier of vehicle descriptor data.' }),
  ),
})

export type V3VehicleDescriptor = Schema.Schema.Type<typeof V3VehicleDescriptorSchema>

export const V3VehiclePositionSchema = Schema.Struct({
  bearing: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Compass bearing of the vehicle when known, clockwise from True North, i.e., 0 is North and 90 is East. May be null.\r\n            Only available for some bus runs.',
    }),
  ),
  datetime_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the vehicle position data was supplied.' }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({ description: 'CIS - Metro Train Vehicle Location Direction' }),
  ),
  easting: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'CIS - Metro Train Vehicle Location Easting coordinate',
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'CIS - Metro Train Vehicle Location data expiry time' }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Geographic coordinate of latitude of the vehicle when known. May be null.\r\n            Only available for some bus runs.',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Geographic coordinate of longitude of the vehicle when known. \r\n            Only available for some bus runs.',
    }),
  ),
  northing: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'CIS - Metro Train Vehicle Location Northing coordinate',
    }),
  ),
  supplier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Supplier of vehicle position data.' }),
  ),
})

export type V3VehiclePosition = Schema.Schema.Type<typeof V3VehiclePositionSchema>

export const V3RunSchema = Schema.Struct({
  destination_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of destination of run' }),
  ),
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  express_stop_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of remaining skipped/express stations for the run/service from a stop',
    }),
  ),
  final_stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'stop_id of final stop of run' }),
  ),
  geopath: Schema.optionalKey(
    Schema.Array(V2ObjectSchema).annotate({ description: 'Geopath of the route' }),
  ),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  run_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    }),
  ),
  run_ref: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alphanumeric trip/service run identifier' }),
  ),
  run_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Chronological sequence of the trip/service run on the route in direction. Order ascendingly by this field to get chronological order (earliest first) of runs with the same route_id and direction_id.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of metropolitan train run; returns "scheduled" for other modes',
    }),
  ),
  vehicle_descriptor: Schema.optionalKey(V3VehicleDescriptorSchema),
  vehicle_position: Schema.optionalKey(V3VehiclePositionSchema),
})

export type V3Run = Schema.Schema.Type<typeof V3RunSchema>

export const V3StatusSchema = Schema.Struct({
  health: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'API system health status (0=offline, 1=online)',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'API Version number' })),
})

export type V3Status = Schema.Schema.Type<typeof V3StatusSchema>

export const V3BulkDeparturesStopResponseSchema = Schema.Struct({
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_suburb: Schema.optionalKey(Schema.String.annotate({ description: 'suburb of stop' })),
})

export type V3BulkDeparturesStopResponse = Schema.Schema.Type<
  typeof V3BulkDeparturesStopResponseSchema
>

export const V3BulkDeparturesResponseSchema = Schema.Struct({
  directions: Schema.optionalKey(
    Schema.Array(V3DirectionSchema).annotate({ description: 'Directions of travel of route' }),
  ),
  disruptions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DisruptionSchema).annotate({
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(V3BulkDeparturesUpdateResponseSchema).annotate({
      description:
        'Contains departures for the requested stop and route(s). It includes details as to the route_direction and whether it is still valid.',
    }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(V2ObjectSchema).annotate({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  runs: Schema.optionalKey(
    Schema.Array(V3RunSchema).annotate({ description: 'Individual trips/services of a route' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stops: Schema.optionalKey(
    Schema.Record(Schema.String, V3BulkDeparturesStopResponseSchema).annotate({
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    }),
  ),
})

export type V3BulkDeparturesResponse = Schema.Schema.Type<typeof V3BulkDeparturesResponseSchema>

export const V3DeparturesBroadParametersSchema = Schema.Struct({
  date_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
    }),
  ),
  expand: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    }),
  ),
  gtfs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data',
    }),
  ),
  include_cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  max_results: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of results returned',
    }),
  ),
  platform_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Filter by platform number at stop',
    }),
  ),
})

export type V3DeparturesBroadParameters = Schema.Schema.Type<
  typeof V3DeparturesBroadParametersSchema
>

export const V3StopModelSchema = Schema.Struct({
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  stop_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: Schema.optionalKey(Schema.String.annotate({ description: 'suburb of stop' })),
})

export type V3StopModel = Schema.Schema.Type<typeof V3StopModelSchema>

export const V3DeparturesResponseSchema = Schema.Struct({
  departures: Schema.optionalKey(
    Schema.Array(V3DepartureSchema).annotate({
      description: 'Timetabled and real-time service departures',
    }),
  ),
  directions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DirectionSchema).annotate({
      description: 'Directions of travel of route',
    }),
  ),
  disruptions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DisruptionSchema).annotate({
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  routes: Schema.optionalKey(
    Schema.Record(Schema.String, V2ObjectSchema).annotate({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  runs: Schema.optionalKey(
    Schema.Record(Schema.String, V3RunSchema).annotate({
      description: 'Individual trips/services of a route',
    }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stops: Schema.optionalKey(
    Schema.Record(Schema.String, V3StopModelSchema).annotate({
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    }),
  ),
})

export type V3DeparturesResponse = Schema.Schema.Type<typeof V3DeparturesResponseSchema>

export const V3DeparturesSpecificParametersSchema = Schema.Struct({
  date_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
    }),
  ),
  expand: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    }),
  ),
  gtfs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that stop_id parameter will accept "GTFS stop_id" data',
    }),
  ),
  include_cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  max_results: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of results returned',
    }),
  ),
})

export type V3DeparturesSpecificParameters = Schema.Schema.Type<
  typeof V3DeparturesSpecificParametersSchema
>

export const V3DirectionWithDescriptionSchema = Schema.Struct({
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  direction_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of direction of travel' }),
  ),
  route_direction_description: Schema.optionalKey(Schema.String),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
})

export type V3DirectionWithDescription = Schema.Schema.Type<typeof V3DirectionWithDescriptionSchema>

export const V3DirectionsResponseSchema = Schema.Struct({
  directions: Schema.optionalKey(
    Schema.Array(V3DirectionWithDescriptionSchema).annotate({
      description: 'Directions of travel of route',
    }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3DirectionsResponse = Schema.Schema.Type<typeof V3DirectionsResponseSchema>

export const V3DisruptionModeSchema = Schema.Struct({
  disruption_mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Disruption mode identifier' }),
  ),
  disruption_mode_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of disruption mode' }),
  ),
})

export type V3DisruptionMode = Schema.Schema.Type<typeof V3DisruptionModeSchema>

export const V3DisruptionModesResponseSchema = Schema.Struct({
  disruption_modes: Schema.optionalKey(
    Schema.Array(V3DisruptionModeSchema).annotate({ description: 'Transport mode identifiers' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3DisruptionModesResponse = Schema.Schema.Type<typeof V3DisruptionModesResponseSchema>

export const V3DisruptionResponseSchema = Schema.Struct({
  disruption: Schema.optionalKey(V3DisruptionSchema),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3DisruptionResponse = Schema.Schema.Type<typeof V3DisruptionResponseSchema>

export const V3DisruptionsSchema = Schema.Struct({
  ferry: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to ferry',
    }),
  ),
  general: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to multiple route_types',
    }),
  ),
  interstate_train: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to interstate train',
    }),
  ),
  metro_bus: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to metropolitan bus',
    }),
  ),
  metro_train: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to metropolitan train',
    }),
  ),
  metro_tram: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to metropolitan tram',
    }),
  ),
  night_bus: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to night bus',
    }),
  ),
  regional_bus: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to regional bus',
    }),
  ),
  regional_coach: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to V/Line coach',
    }),
  ),
  regional_train: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to V/Line train',
    }),
  ),
  school_bus: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to school bus',
    }),
  ),
  skybus: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to skybus',
    }),
  ),
  taxi: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to taxi',
    }),
  ),
  telebus: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Subset of disruption information applicable to telebus services',
    }),
  ),
})

export type V3Disruptions = Schema.Schema.Type<typeof V3DisruptionsSchema>

export const V3DisruptionsResponseSchema = Schema.Struct({
  disruptions: Schema.optionalKey(V3DisruptionsSchema),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3DisruptionsResponse = Schema.Schema.Type<typeof V3DisruptionsResponseSchema>

export const V3DynamoDbTimetableSchema = Schema.Struct({
  applicable_local_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formated date string of applicable date',
      readOnly: true,
    }),
  ),
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the named table has been created in DynamoDB (i.e. at least one departure record has been loaded),\r\n            or false if there are no records for this date and transport type.',
    }),
  ),
  parser_mapping_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Diva Mapping Version used to load Parser into DynamoDB',
    }),
  ),
  parser_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Parser verison' }),
  ),
  pt_mapping_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Diva Mapping Version used to load PT into DynamoDB' }),
  ),
  pt_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'PT version' }),
  ),
  table_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of corresponding table in DynamoDB.' }),
  ),
  transport_type: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4]).annotate({
      description: 'A.k.a. Transport Mode (e.g. Train, Tram, Bus, V/Line, Nightrider)',
    }),
  ),
})

export type V3DynamoDbTimetable = Schema.Schema.Type<typeof V3DynamoDbTimetableSchema>

export const V3DynamoDbTimetablesReponseSchema = Schema.Struct({
  status: Schema.optionalKey(V3StatusSchema),
  timetables: Schema.optionalKey(Schema.Array(V3DynamoDbTimetableSchema)),
})

export type V3DynamoDbTimetablesReponse = Schema.Schema.Type<
  typeof V3DynamoDbTimetablesReponseSchema
>

export const V3ErrorResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  status: Schema.optionalKey(V3StatusSchema),
}).annotate({ description: 'An error response' })

export type V3ErrorResponse = Schema.Schema.Type<typeof V3ErrorResponseSchema>

export const V3FareEstimateResponseSchema = Schema.Unknown

export type V3FareEstimateResponse = Schema.Schema.Type<typeof V3FareEstimateResponseSchema>

export const V3GenerateDivaMappingResponseSchema = Schema.Struct({
  mapping_version: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3GenerateDivaMappingResponse = Schema.Schema.Type<
  typeof V3GenerateDivaMappingResponseSchema
>

export const V3OutletSchema = Schema.Struct({
  outlet_business: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business name of the outlet' }),
  ),
  outlet_business_hour_fri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Friday' }),
  ),
  outlet_business_hour_mon: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Monday' }),
  ),
  outlet_business_hour_sat: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Saturday' }),
  ),
  outlet_business_hour_sun: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Sunday' }),
  ),
  outlet_business_hour_thur: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Thursday' }),
  ),
  outlet_business_hour_tue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Tuesday' }),
  ),
  outlet_business_hour_wed: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Wednesday' }),
  ),
  outlet_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at outlet' }),
  ),
  outlet_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at outlet' }),
  ),
  outlet_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location name of the outlet' }),
  ),
  outlet_notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    }),
  ),
  outlet_postcode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The postcode for the outlet' }),
  ),
  outlet_slid_spid: Schema.optionalKey(Schema.String.annotate({ description: 'The SLID / SPID' })),
  outlet_suburb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city/municipality the outlet is in' }),
  ),
})

export type V3Outlet = Schema.Schema.Type<typeof V3OutletSchema>

export const V3OutletGeolocationSchema = Schema.Struct({
  outlet_business: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business name of the outlet' }),
  ),
  outlet_business_hour_fri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Friday' }),
  ),
  outlet_business_hour_mon: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Monday' }),
  ),
  outlet_business_hour_sat: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Saturday' }),
  ),
  outlet_business_hour_sun: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Sunday' }),
  ),
  outlet_business_hour_thur: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Thursday' }),
  ),
  outlet_business_hour_tue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Tuesday' }),
  ),
  outlet_business_hour_wed: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Wednesday' }),
  ),
  outlet_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
    }),
  ),
  outlet_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at outlet' }),
  ),
  outlet_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at outlet' }),
  ),
  outlet_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location name of the outlet' }),
  ),
  outlet_notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    }),
  ),
  outlet_postcode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The postcode for the outlet' }),
  ),
  outlet_slid_spid: Schema.optionalKey(Schema.String.annotate({ description: 'The SLID / SPID' })),
  outlet_suburb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city/municipality the outlet is in' }),
  ),
})

export type V3OutletGeolocation = Schema.Schema.Type<typeof V3OutletGeolocationSchema>

export const V3OutletGeolocationParametersSchema = Schema.Struct({
  max_distance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters (default = 300)',
    }),
  ),
  max_results: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of results returned (default = 30)',
    }),
  ),
})

export type V3OutletGeolocationParameters = Schema.Schema.Type<
  typeof V3OutletGeolocationParametersSchema
>

export const V3OutletGeolocationResponseSchema = Schema.Struct({
  outlets: Schema.optionalKey(
    Schema.Array(V3OutletGeolocationSchema).annotate({ description: 'myki ticket outlets' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3OutletGeolocationResponse = Schema.Schema.Type<
  typeof V3OutletGeolocationResponseSchema
>

export const V3OutletParametersSchema = Schema.Struct({
  max_results: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of results returned (default = 30)',
    }),
  ),
})

export type V3OutletParameters = Schema.Schema.Type<typeof V3OutletParametersSchema>

export const V3OutletResponseSchema = Schema.Struct({
  outlets: Schema.optionalKey(
    Schema.Array(V3OutletSchema).annotate({ description: 'myki ticket outlets' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3OutletResponse = Schema.Schema.Type<typeof V3OutletResponseSchema>

export const V3PatternDepartureSchema = Schema.Struct({
  at_platform: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
    }),
  ),
  departure_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
    }),
  ),
  direction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Direction of travel identifier',
    }),
  ),
  disruption_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Disruption information identifier(s)' }),
  ),
  estimated_departure_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Real-time estimate of departure time and date in ISO 8601 UTC format',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
    }),
  ),
  platform_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Platform number at stop (metropolitan train only; returns null for other modes)',
    }),
  ),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  run_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      readOnly: true,
    }),
  ),
  run_ref: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alphanumeric trip/service run identifier' }),
  ),
  scheduled_departure_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format',
    }),
  ),
  skipped_stops: Schema.optionalKey(
    Schema.Array(V3StopModelSchema).annotate({
      description: 'The stops to be skipped following the current departure in order.',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
})

export type V3PatternDeparture = Schema.Schema.Type<typeof V3PatternDepartureSchema>

export const V3ResultOutletSchema = Schema.Struct({
  outlet_business: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business name of the outlet' }),
  ),
  outlet_business_hour_fri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Friday' }),
  ),
  outlet_business_hour_mon: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Monday' }),
  ),
  outlet_business_hour_sat: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Saturday' }),
  ),
  outlet_business_hour_sun: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Sunday' }),
  ),
  outlet_business_hour_thur: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Thursday' }),
  ),
  outlet_business_hour_tue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Tuesday' }),
  ),
  outlet_business_hour_wed: Schema.optionalKey(
    Schema.String.annotate({ description: 'The business hours on Wednesday' }),
  ),
  outlet_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
    }),
  ),
  outlet_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at outlet' }),
  ),
  outlet_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at outlet' }),
  ),
  outlet_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location name of the outlet' }),
  ),
  outlet_notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
    }),
  ),
  outlet_postcode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The postcode for the outlet' }),
  ),
  outlet_slid_spid: Schema.optionalKey(Schema.String.annotate({ description: 'The SLID / SPID' })),
  outlet_suburb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city/municipality the outlet is in' }),
  ),
})

export type V3ResultOutlet = Schema.Schema.Type<typeof V3ResultOutletSchema>

export const V3RouteServiceStatusSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type V3RouteServiceStatus = Schema.Schema.Type<typeof V3RouteServiceStatusSchema>

export const V3ResultRouteSchema = Schema.Struct({
  route_gtfs_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'GTFS Identifer of the route' }),
  ),
  route_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Route identifier' }),
  ),
  route_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of route' })),
  route_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Route number presented to public (nb. not route_id)' }),
  ),
  route_service_status: Schema.optionalKey(V3RouteServiceStatusSchema),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
})

export type V3ResultRoute = Schema.Schema.Type<typeof V3ResultRouteSchema>

export const V3ResultStopSchema = Schema.Struct({
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(V3ResultRouteSchema).annotate({
      description: 'List of routes travelling through the stop',
    }),
  ),
  stop_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: Schema.optionalKey(Schema.String.annotate({ description: 'suburb of stop' })),
})

export type V3ResultStop = Schema.Schema.Type<typeof V3ResultStopSchema>

export const V3RouteDeparturesSpecificParametersSchema = Schema.Struct({
  date_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  expand: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    }),
  ),
  include_cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
    }),
  ),
  include_geopath: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the route geopath should be returned' }),
  ),
  look_backwards: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
    }),
  ),
  max_results: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of results returned',
    }),
  ),
  scheduled_timetables: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true, all timetable information returned by Chronos will be sourced from the scheduled timetables,\r\n            while when set to false (default state), the operational timetables will be used where available.',
    }),
  ),
  train_scheduled_timetables: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'DEPRECATED - use `scheduled_timetables` instead' }),
  ),
})

export type V3RouteDeparturesSpecificParameters = Schema.Schema.Type<
  typeof V3RouteDeparturesSpecificParametersSchema
>

export const V3RouteResponseSchema = Schema.Struct({
  route: Schema.optionalKey(V2ObjectSchema),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3RouteResponse = Schema.Schema.Type<typeof V3RouteResponseSchema>

export const V3RouteTypeSchema = Schema.Struct({
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  route_type_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of transport mode' }),
  ),
})

export type V3RouteType = Schema.Schema.Type<typeof V3RouteTypeSchema>

export const V3RouteTypesResponseSchema = Schema.Struct({
  route_types: Schema.optionalKey(
    Schema.Array(V3RouteTypeSchema).annotate({ description: 'Transport mode identifiers' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3RouteTypesResponse = Schema.Schema.Type<typeof V3RouteTypesResponseSchema>

export const V3RunResponseSchema = Schema.Struct({
  run: Schema.optionalKey(V3RunSchema),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3RunResponse = Schema.Schema.Type<typeof V3RunResponseSchema>

export const V3RunsResponseSchema = Schema.Struct({
  runs: Schema.optionalKey(
    Schema.Array(V3RunSchema).annotate({ description: 'Individual trips/services of a route' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3RunsResponse = Schema.Schema.Type<typeof V3RunsResponseSchema>

export const V3SearchParametersSchema = Schema.Struct({
  include_addresses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Placeholder for future development; currently unavailable',
    }),
  ),
  include_outlets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if outlets will be returned in response (default = true)',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Filter by geographic coordinate of latitude' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Filter by geographic coordinate of longitude' }),
  ),
  match_route_by_suburb: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to find routes by suburbs in the search term (default = true)',
    }),
  ),
  match_stop_by_gtfs_stop_id: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to search for stops according to a metlink stop ID (default = false)',
    }),
  ),
  match_stop_by_suburb: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether to find stops by suburbs in the search term (default = true)',
    }),
  ),
  max_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters',
    }),
  ),
  route_types: Schema.optionalKey(
    Schema.Array(Schema.Literals([0, 1, 2, 3, 4])).annotate({
      description:
        'Filter by route_type; values returned via RouteTypes API (note: stops and routes are ordered by route_types specified)',
    }),
  ),
})

export type V3SearchParameters = Schema.Schema.Type<typeof V3SearchParametersSchema>

export const V3SearchResultSchema = Schema.Struct({
  outlets: Schema.optionalKey(
    Schema.Array(V3ResultOutletSchema).annotate({ description: 'myki ticket outlets' }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(V3ResultRouteSchema).annotate({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stops: Schema.optionalKey(
    Schema.Array(V3ResultStopSchema).annotate({
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    }),
  ),
})

export type V3SearchResult = Schema.Schema.Type<typeof V3SearchResultSchema>

export const V3SiriReferenceDataDetailSchema = Schema.Struct({
  direction_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  route_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  route_number_short: Schema.optionalKey(Schema.String.annotate({ description: 'Route number' })),
  route_type: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tracking_supplier_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Authority (Upstream SIRI provider) of a route and direction',
    }),
  ),
})

export type V3SiriReferenceDataDetail = Schema.Schema.Type<typeof V3SiriReferenceDataDetailSchema>

export const V3SiriStopsRefsDictionarySchema = Schema.Struct({
  stop_point_refs: Schema.optionalKey(
    Schema.Record(Schema.String, V3SiriReferenceDataDetailSchema).annotate({ readOnly: true }),
  ),
  unmatched_stop_point_refs: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
})

export type V3SiriStopsRefsDictionary = Schema.Schema.Type<typeof V3SiriStopsRefsDictionarySchema>

export const V3SiriDirectionRefsDictionarySchema = Schema.Struct({
  direction_refs: Schema.optionalKey(
    Schema.Record(Schema.String, V3SiriStopsRefsDictionarySchema).annotate({ readOnly: true }),
  ),
})

export type V3SiriDirectionRefsDictionary = Schema.Schema.Type<
  typeof V3SiriDirectionRefsDictionarySchema
>

export const V3SiriDownstreamSubscriptionTopicSchema = Schema.Struct({
  direction_ref: Schema.optionalKey(Schema.Literals([1, 2, 5, 10, 16, 32, 65, 130])),
  line_ref: Schema.optionalKey(Schema.String),
  route_type: Schema.optionalKey(Schema.Literals([0, 1, 2, 3, 4])),
})

export type V3SiriDownstreamSubscriptionTopic = Schema.Schema.Type<
  typeof V3SiriDownstreamSubscriptionTopicSchema
>

export const V3SiriDownstreamSubscriptionSchema = Schema.Struct({
  consumer_address: Schema.optionalKey(Schema.String),
  initial_termination_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  message_type: Schema.optionalKey(Schema.Literals([0, 1])),
  preview_interval: Schema.optionalKey(Schema.String),
  siri_format: Schema.optionalKey(Schema.Literals([0, 1])),
  siri_version: Schema.optionalKey(Schema.String.check(Schema.isPattern(/1.3|2.0/))),
  subscriber_ref: Schema.optionalKey(Schema.String),
  subscription_ref: Schema.optionalKey(Schema.String),
  topics: Schema.optionalKey(Schema.Array(V3SiriDownstreamSubscriptionTopicSchema)),
  validity_period_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  validity_period_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type V3SiriDownstreamSubscription = Schema.Schema.Type<
  typeof V3SiriDownstreamSubscriptionSchema
>

export const V3SiriDownstreamSubscriptionDeleteRequestSchema = Schema.Struct({
  subscriber_ref: Schema.String.annotate({ description: 'Siri Subscriber Ref' }),
  subscription_ref: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Siri Subscription Reference(s) - Unique to a Subscriber Ref.\r\n            If `null`, then all subscriptions will be terminated for the referenced Subscriber.',
    }),
  ),
})

export type V3SiriDownstreamSubscriptionDeleteRequest = Schema.Schema.Type<
  typeof V3SiriDownstreamSubscriptionDeleteRequestSchema
>

export const V3SiriDownstreamSubscriptionResponseSchema = Schema.Struct({
  valid_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Data Horizon of Chronos' }),
  ),
})

export type V3SiriDownstreamSubscriptionResponse = Schema.Schema.Type<
  typeof V3SiriDownstreamSubscriptionResponseSchema
>

export const V3SiriSubscriptionTopicSchema = Schema.Struct({
  direction_ref: Schema.optionalKey(
    Schema.Literals([1, 2, 5, 10, 16, 32, 65, 130]).annotate({
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    }),
  ),
  line_ref: Schema.String.annotate({ description: 'Siri LineRef' }),
  route_type: Schema.Literals([0, 1, 2, 3, 4]).annotate({
    description: 'Route Type eg. 0 (Train) 1 (Tram) 2 (Bus) 3 (Vline) 4 (NightRider)',
  }),
})

export type V3SiriSubscriptionTopic = Schema.Schema.Type<typeof V3SiriSubscriptionTopicSchema>

export const V3SiriEstimatedTimetableSubscriptionRequestSchema = Schema.Struct({
  consumer_address: Schema.String.annotate({
    description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
  }),
  initial_termination_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Siri Initial Termination Time - Expiry of the subscription' }),
  preview_interval: Schema.String.annotate({ description: 'Siri Preview Interval' }),
  siri_format: Schema.Literals([0, 1]).annotate({
    description: "Siri Message Format 'xml' or 'json'",
  }),
  siri_version: Schema.String.check(Schema.isPattern(/1.3|2.0/)).annotate({
    description: "Siri Message Version '1.3' or '2.0'",
  }),
  subscriber_ref: Schema.String.annotate({ description: 'Siri Subscriber Ref' }),
  subscription_ref: Schema.String.annotate({
    description: 'Siri Subscription Ref - Unique to a Subscriber Ref',
  }),
  topics: Schema.Array(V3SiriSubscriptionTopicSchema),
})

export type V3SiriEstimatedTimetableSubscriptionRequest = Schema.Schema.Type<
  typeof V3SiriEstimatedTimetableSubscriptionRequestSchema
>

export const V3SiriLineRefSchema = Schema.Struct({
  direction_ref: Schema.optionalKey(
    Schema.Literals([1, 2, 5, 10, 16, 32, 65, 130]).annotate({
      description:
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    }),
  ),
  line_ref: Schema.String.annotate({ description: 'Siri LineRef' }),
})

export type V3SiriLineRef = Schema.Schema.Type<typeof V3SiriLineRefSchema>

export const V3SiriLineRefDirectionRefStopPointRefSchema = Schema.Struct({
  direction_ref: Schema.Literals([1, 2, 5, 10, 16, 32, 65, 130]).annotate({
    description:
      'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
  }),
  line_ref: Schema.String.annotate({ description: 'Siri LineRef' }),
  stop_point_ref: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Siri StopPointRef',
  }),
})

export type V3SiriLineRefDirectionRefStopPointRef = Schema.Schema.Type<
  typeof V3SiriLineRefDirectionRefStopPointRefSchema
>

export const V3SiriLineRefDirectionRefsDictionarySchema = Schema.Struct({
  direction_refs: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(V3SiriReferenceDataDetailSchema)),
  ),
  unmatched_direction_refs: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type V3SiriLineRefDirectionRefsDictionary = Schema.Schema.Type<
  typeof V3SiriLineRefDirectionRefsDictionarySchema
>

export const V3SiriLineRefMappingsResponseSchema = Schema.Struct({
  line_refs: Schema.optionalKey(
    Schema.Record(Schema.String, V3SiriLineRefDirectionRefsDictionarySchema),
  ),
  mapping_version: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(V3StatusSchema),
})

export type V3SiriLineRefMappingsResponse = Schema.Schema.Type<
  typeof V3SiriLineRefMappingsResponseSchema
>

export const V3SiriLineRefsRequestSchema = Schema.Struct({
  line_refs: Schema.optionalKey(Schema.Array(V3SiriLineRefSchema)),
  mapping_version: Schema.String.annotate({
    description:
      'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
  }),
})

export type V3SiriLineRefsRequest = Schema.Schema.Type<typeof V3SiriLineRefsRequestSchema>

export const V3SiriProductionTimetableSubscriptionRequestSchema = Schema.Struct({
  consumer_address: Schema.String.annotate({
    description: 'Siri Consumer Address - Baseline and Updates will be sent to this address',
  }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Siri End Time of the Validity Period' }),
  initial_termination_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Siri Initial Termination Time - Expiry of the subscription' }),
  siri_format: Schema.Literals([0, 1]).annotate({
    description: "Siri Message Format 'xml' or 'json'",
  }),
  siri_version: Schema.String.check(Schema.isPattern(/1.3|2.0/)).annotate({
    description: "Siri Message Version '1.3' or '2.0'",
  }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Siri Start Time of the Validity Period' }),
  subscriber_ref: Schema.String.annotate({ description: 'Siri Subscriber Ref' }),
  subscription_ref: Schema.String.annotate({
    description: 'Siri Subscription Ref - Unique to a Subscriber Ref',
  }),
  topics: Schema.Array(V3SiriSubscriptionTopicSchema),
})

export type V3SiriProductionTimetableSubscriptionRequest = Schema.Schema.Type<
  typeof V3SiriProductionTimetableSubscriptionRequestSchema
>

export const V3StopPointSchema = Schema.Struct({
  stop_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type V3StopPoint = Schema.Schema.Type<typeof V3StopPointSchema>

export const V3SiriReferenceDataMappingsResponseSchema = Schema.Struct({
  line_refs: Schema.optionalKey(
    Schema.Record(Schema.String, V3SiriDirectionRefsDictionarySchema).annotate({
      description: 'SIRI LineRef',
      readOnly: true,
    }),
  ),
  mapping_version: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(V3StatusSchema),
  stop_point_refs: Schema.optionalKey(
    Schema.Record(Schema.String, V3StopPointSchema).annotate({ readOnly: true }),
  ),
})

export type V3SiriReferenceDataMappingsResponse = Schema.Schema.Type<
  typeof V3SiriReferenceDataMappingsResponseSchema
>

export const V3SiriReferenceDataRequestSchema = Schema.Struct({
  date_utc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
    }),
  ),
  line_refs: Schema.Array(V3SiriLineRefDirectionRefStopPointRefSchema),
  mapping_version: Schema.String.annotate({
    description:
      'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
  }),
  stop_point_refs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Siri StopPointRef',
    }),
  ),
})

export type V3SiriReferenceDataRequest = Schema.Schema.Type<typeof V3SiriReferenceDataRequestSchema>

export const V3StopAccessibilityWheelchairSchema = Schema.Struct({
  accessible_ramp: Schema.optionalKey(Schema.Boolean),
  low_ticket_counter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is at least one low ticket counter at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  manouvering: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is a space for mobility device to board on or off a transport mode',
    }),
  ),
  parking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is at least one accessible parking spot at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  raised_platform: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is a raised platform to board a train',
    }),
  ),
  raised_platform_shelther: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is shelter near the raised platform',
    }),
  ),
  ramp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are ramps (&lt;1:14) at the stop/platform',
    }),
  ),
  secondary_path: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is a path beyond the stop which is accessible',
    }),
  ),
  steep_ramp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there are ramps (&gt;1:14) at the stop/platform',
    }),
  ),
  telephone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is at least one accessible telephone at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  toilet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is at least one accessible toilet at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
})

export type V3StopAccessibilityWheelchair = Schema.Schema.Type<
  typeof V3StopAccessibilityWheelchairSchema
>

export const V3StopAccessibilitySchema = Schema.Struct({
  audio_customer_information: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is at least one audio customer information at the stop/platform',
    }),
  ),
  escalator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there is at least one accessible escalator at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
    }),
  ),
  hearing_loop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is a hearing loop facility at the stop/platform',
    }),
  ),
  lift: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is an elevator at the stop/platform',
    }),
  ),
  lighting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there is lighting at the stop' }),
  ),
  platform_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Indicates the platform number for xivic information (Platform 0 indicates general stop facilities)',
    }),
  ),
  stairs: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if there are stairs available in the stop' }),
  ),
  stop_accessible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the stop is accessible' }),
  ),
  tactile_ground_surface_indicator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there are tactile tiles (also known as tactile ground surface indicators, or TGSIs) at the stop',
    }),
  ),
  waiting_room: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is a general waiting area at the stop',
    }),
  ),
  wheelchair: Schema.optionalKey(V3StopAccessibilityWheelchairSchema),
})

export type V3StopAccessibility = Schema.Schema.Type<typeof V3StopAccessibilitySchema>

export const V3StopAmenityDetailsSchema = Schema.Struct({
  car_parking: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of free car parking spots at the stop' }),
  ),
  cctv: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if there are CCTV (i.e. closed circuit television) cameras at the stop',
    }),
  ),
  taxi_rank: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is a taxi rank at or near the stop',
    }),
  ),
  toilet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if there is a public toilet at or near the stop',
    }),
  ),
})

export type V3StopAmenityDetails = Schema.Schema.Type<typeof V3StopAmenityDetailsSchema>

export const V3StopBasicSchema = Schema.Struct({
  stop_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stop_name: Schema.optionalKey(Schema.String),
})

export type V3StopBasic = Schema.Schema.Type<typeof V3StopBasicSchema>

export const V3StopGpsSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
})

export type V3StopGps = Schema.Schema.Type<typeof V3StopGpsSchema>

export const V3StopLocationSchema = Schema.Struct({ gps: Schema.optionalKey(V3StopGpsSchema) })

export type V3StopLocation = Schema.Schema.Type<typeof V3StopLocationSchema>

export const V3StopStaffingSchema = Schema.Struct({
  fri_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  fri_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  fri_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  fri_pm_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  mon_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  mon_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  mon_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  mon_pm_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  ph_additional_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stop staffing hours' }),
  ),
  ph_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  ph_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sat_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sat_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sat_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sat_pm_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sun_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sun_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sun_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  sun_pm_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  thu_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  thu_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  thu_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  thu_pm_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  tue_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  tue_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  tue_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  tue_pm_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  wed_am_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  wed_am_to: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  wed_pm_To: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
  wed_pm_from: Schema.optionalKey(Schema.String.annotate({ description: 'Stop staffing hours' })),
})

export type V3StopStaffing = Schema.Schema.Type<typeof V3StopStaffingSchema>

export const V3StopDetailsSchema = Schema.Struct({
  disruption_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Disruption information identifier(s)' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(V2ObjectSchema).annotate({ description: 'Routes travelling through the stop' }),
  ),
  station_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The definition applicable to the station_type; returns null for V/Line train',
    }),
  ),
  station_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of metropolitan train station (i.e. "Premium", "Host" or "Unstaffed" station); returns null for V/Line train',
    }),
  ),
  stop_accessibility: Schema.optionalKey(V3StopAccessibilitySchema),
  stop_amenities: Schema.optionalKey(V3StopAmenityDetailsSchema),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_location: Schema.optionalKey(V3StopLocationSchema),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_staffing: Schema.optionalKey(V3StopStaffingSchema),
})

export type V3StopDetails = Schema.Schema.Type<typeof V3StopDetailsSchema>

export const V3StopGeosearchSchema = Schema.Struct({
  disruption_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Disruption information identifier(s)' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(V2ObjectSchema).annotate({
      description: 'List of routes travelling through the stop',
    }),
  ),
  stop_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: Schema.optionalKey(Schema.String.annotate({ description: 'suburb of stop' })),
})

export type V3StopGeosearch = Schema.Schema.Type<typeof V3StopGeosearchSchema>

export const V3StopTicketSchema = Schema.Struct({
  is_free_fare_zone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the stop is inside the free fare zone',
    }),
  ),
  ticket_checks: Schema.optionalKey(Schema.Boolean),
  ticket_machine: Schema.optionalKey(Schema.Boolean),
  ticket_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the ticket type for the stop (myki, paper or both)',
    }),
  ),
  ticket_zones: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  vline_reservation: Schema.optionalKey(Schema.Boolean),
  zone: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the zone' })),
})

export type V3StopTicket = Schema.Schema.Type<typeof V3StopTicketSchema>

export const V3StopOnRouteSchema = Schema.Struct({
  disruption_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Disruption information identifier(s)' }),
  ),
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: Schema.optionalKey(Schema.String.annotate({ description: 'suburb of stop' })),
  stop_ticket: Schema.optionalKey(V3StopTicketSchema),
})

export type V3StopOnRoute = Schema.Schema.Type<typeof V3StopOnRouteSchema>

export const V3StopResponseSchema = Schema.Struct({
  disruptions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DisruptionSchema).annotate({
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stop: Schema.optionalKey(V3StopDetailsSchema),
})

export type V3StopResponse = Schema.Schema.Type<typeof V3StopResponseSchema>

export const V3StoppingPatternStopSchema = Schema.Struct({
  route_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transport mode identifier' }),
  ),
  stop_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Distance of stop from input location (in metres); returns 0 if no location is input',
    }),
  ),
  stop_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Stop identifier' }),
  ),
  stop_landmark: Schema.optionalKey(
    Schema.String.annotate({ description: 'Landmark in proximity of stop' }),
  ),
  stop_latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of latitude at stop' }),
  ),
  stop_longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Geographic coordinate of longitude at stop' }),
  ),
  stop_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of stop' })),
  stop_sequence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
    }),
  ),
  stop_suburb: Schema.optionalKey(Schema.String.annotate({ description: 'suburb of stop' })),
  stop_ticket: Schema.optionalKey(V3StopTicketSchema),
})

export type V3StoppingPatternStop = Schema.Schema.Type<typeof V3StoppingPatternStopSchema>

export const V3StoppingPatternSchema = Schema.Struct({
  departures: Schema.optionalKey(
    Schema.Array(V3PatternDepartureSchema).annotate({
      description: 'Timetabled and real-time service departures',
    }),
  ),
  directions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DirectionSchema).annotate({
      description: 'Directions of travel of route',
    }),
  ),
  disruptions: Schema.optionalKey(
    Schema.Array(V3DisruptionSchema).annotate({
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  routes: Schema.optionalKey(
    Schema.Record(Schema.String, V2ObjectSchema).annotate({
      description: 'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
    }),
  ),
  runs: Schema.optionalKey(
    Schema.Record(Schema.String, V3RunSchema).annotate({
      description: 'Individual trips/services of a route',
    }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stops: Schema.optionalKey(
    Schema.Record(Schema.String, V3StoppingPatternStopSchema).annotate({
      description: 'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
    }),
  ),
})

export type V3StoppingPattern = Schema.Schema.Type<typeof V3StoppingPatternSchema>

export const V3StopsByDistanceResponseSchema = Schema.Struct({
  disruptions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DisruptionSchema).annotate({
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stops: Schema.optionalKey(
    Schema.Array(V3StopGeosearchSchema).annotate({
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    }),
  ),
})

export type V3StopsByDistanceResponse = Schema.Schema.Type<typeof V3StopsByDistanceResponseSchema>

export const V3StopsOnRouteResponseSchema = Schema.Struct({
  disruptions: Schema.optionalKey(
    Schema.Record(Schema.String, V3DisruptionSchema).annotate({
      description: 'Disruption information applicable to relevant routes or stops',
    }),
  ),
  geopath: Schema.optionalKey(
    Schema.Array(V2ObjectSchema).annotate({ description: 'GeoPath for the route' }),
  ),
  status: Schema.optionalKey(V3StatusSchema),
  stops: Schema.optionalKey(
    Schema.Array(V3StopOnRouteSchema).annotate({
      description: 'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
    }),
  ),
})

export type V3StopsOnRouteResponse = Schema.Schema.Type<typeof V3StopsOnRouteResponseSchema>

export const getV3DeparturesRouteTypeRouteTypeStopStopIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
      stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      platform_numbers: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      direction_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      gtfs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      include_cancelled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      look_backwards: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DeparturesResponseSchema),
})

export const getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
      stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      route_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      gtfs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      include_cancelled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      look_backwards: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DeparturesResponseSchema),
})

export const getV3DirectionsRouteRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DirectionsResponseSchema),
})

export const getV3DirectionsDirectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DirectionsResponseSchema),
})

export const getV3DirectionsDirectionIdRouteTypeRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DirectionsResponseSchema),
})

export const getV3DisruptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
            ),
          ),
        ),
      ),
      disruption_modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(
                  Schema.decodeTo(
                    Schema.Literals([1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100]),
                  ),
                ),
            ),
          ),
        ),
      ),
      disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DisruptionsResponseSchema),
})

export const getV3DisruptionsModesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DisruptionModesResponseSchema),
})

export const getV3DisruptionsRouteRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DisruptionsResponseSchema),
})

export const getV3DisruptionsRouteRouteIdStopStopIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DisruptionsResponseSchema),
})

export const getV3DisruptionsStopStopIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DisruptionsResponseSchema),
})

export const getV3DisruptionsDisruptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      disruption_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3DisruptionResponseSchema),
})

export const getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      minZone: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      maxZone: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      journey_touch_on_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      journey_touch_off_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      is_journey_in_free_tram_zone: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      travelled_route_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
            ),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3FareEstimateResponseSchema),
})

export const getV3OutletsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3OutletResponseSchema),
})

export const getV3OutletsLocationLatitudeLongitudeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_distance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3OutletGeolocationResponseSchema),
})

export const getV3PatternRunRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      run_ref: Schema.String,
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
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
      ),
      stop_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      include_skipped_stops: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3StoppingPatternSchema),
})

export const getV3RouteTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RouteTypesResponseSchema),
})

export const getV3RoutesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
            ),
          ),
        ),
      ),
      route_name: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RouteResponseSchema),
})

export const getV3RoutesRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      geopath_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RouteResponseSchema),
})

export const getV3RunsRouteRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          ),
        ),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RunsResponseSchema),
})

export const getV3RunsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RunsResponseSchema),
})

export const getV3RunsRunRefHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_ref: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RunsResponseSchema),
})

export const getV3RunsRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      run_ref: Schema.String,
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
      ),
      date_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3RunResponseSchema),
})

export const getV3SearchSearchTermHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ search_term: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
            ),
          ),
        ),
      ),
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      max_distance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      include_addresses: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_outlets: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      match_stop_by_suburb: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      match_route_by_suburb: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      match_stop_by_gtfs_stop_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3SearchResultSchema),
})

export const getV3StopsLocationLatitudeLongitudeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
            ),
          ),
        ),
      ),
      max_results: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      max_distance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      stop_disruptions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3StopsByDistanceResponseSchema),
})

export const getV3StopsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      stop_disruptions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_geopath: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      geopath_utc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3StopsOnRouteResponseSchema),
})

export const getV3StopsStopIdRouteTypeRouteTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stop_location: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stop_amenities: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stop_accessibility: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stop_contact: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stop_ticket: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      gtfs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stop_staffing: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stop_disruptions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
      devid: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(V3StopResponseSchema),
})
