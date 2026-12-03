import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const V2ObjectSchema = v.partial(v.object({}))

export type V2Object = v.InferOutput<typeof V2ObjectSchema>

export const V2VoidSchema = v.partial(v.object({}))

export type V2Void = v.InferOutput<typeof V2VoidSchema>

export const V3StopDepartureRequestRouteDirectionSchema = v.object({
  direction_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description(
        'Direction of travel identifier; values returned by Directions API - v3/directions',
      ),
    ),
  ),
  direction_name: v.pipe(
    v.string(),
    v.description('Name of direction of travel; values returned by Directions API - v3/directions'),
  ),
  route_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Identifier of route; values returned by Routes API - v3/routes'),
    ),
  ),
})

export type V3StopDepartureRequestRouteDirection = v.InferOutput<
  typeof V3StopDepartureRequestRouteDirectionSchema
>

export const V3StopDepartureRequestSchema = v.object({
  gtfs: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates that stop_id parameter will accept "GTFS stop_id" data and route_directions[x].route_id parameters will accept route_gtfs_id data',
      ),
    ),
  ),
  max_results: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description('Maximum number of results returned'),
    ),
  ),
  route_directions: v.pipe(
    v.array(V3StopDepartureRequestRouteDirectionSchema),
    v.description('The route directions to find departures for at this stop.'),
  ),
  route_type: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
      v.description('Number identifying transport mode; values returned via RouteTypes API'),
    ),
  ),
  stop_id: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description('Identifier of stop; values returned by Stops API'),
    ),
  ),
})

export type V3StopDepartureRequest = v.InferOutput<typeof V3StopDepartureRequestSchema>

export const V3BulkDeparturesRequestSchema = v.object({
  date_utc: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      ),
    ),
  ),
  expand: v.optional(
    v.pipe(
      v.array(
        v.picklist([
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
      v.description(
        'List objects to be returned in full (i.e. expanded) - options include: all, stop, route, run, direction, disruption, none',
      ),
    ),
  ),
  include_cancelled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      ),
    ),
  ),
  include_geopath: v.optional(
    v.pipe(v.boolean(), v.description('Indicates if the route geopath should be returned')),
  ),
  look_backwards: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      ),
    ),
  ),
  requests: v.pipe(
    v.array(V3StopDepartureRequestSchema),
    v.description('Collection of departure requests'),
  ),
})

export type V3BulkDeparturesRequest = v.InferOutput<typeof V3BulkDeparturesRequestSchema>

export const V3DirectionSchema = v.partial(
  v.object({
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    direction_name: v.pipe(v.string(), v.description('Name of direction of travel')),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
  }),
)

export type V3Direction = v.InferOutput<typeof V3DirectionSchema>

export const V3DisruptionDirectionSchema = v.partial(
  v.object({
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    direction_name: v.pipe(v.string(), v.description('Name of direction of travel')),
    route_direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route and direction of travel combination identifier'),
    ),
    service_time: v.pipe(
      v.string(),
      v.description(
        'Time of service to which disruption applies, in 24 hour clock format (HH:MM:SS) AEDT/AEST; returns null if disruption applies to multiple (or no) services',
      ),
    ),
  }),
)

export type V3DisruptionDirection = v.InferOutput<typeof V3DisruptionDirectionSchema>

export const V3DisruptionRouteSchema = v.partial(
  v.object({
    direction: V3DisruptionDirectionSchema,
    route_gtfs_id: v.pipe(v.string(), v.description('GTFS Identifer of the route')),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    route_name: v.pipe(v.string(), v.description('Name of route')),
    route_number: v.pipe(
      v.string(),
      v.description('Route number presented to public (i.e. not route_id)'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
  }),
)

export type V3DisruptionRoute = v.InferOutput<typeof V3DisruptionRouteSchema>

export const V3DisruptionStopSchema = v.partial(
  v.object({
    stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stop_name: v.string(),
  }),
)

export type V3DisruptionStop = v.InferOutput<typeof V3DisruptionStopSchema>

export const V3DisruptionSchema = v.partial(
  v.object({
    colour: v.string(),
    description: v.pipe(v.string(), v.description('Description of the disruption')),
    display_on_board: v.boolean(),
    display_status: v.boolean(),
    disruption_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Disruption information identifier'),
    ),
    disruption_status: v.pipe(
      v.string(),
      v.description('Status of the disruption (e.g. "Planned", "Current")'),
    ),
    disruption_type: v.pipe(v.string(), v.description('Type of disruption')),
    from_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time at which disruption begins, in ISO 8601 UTC format'),
    ),
    last_updated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time disruption information was last updated by PTV, in ISO 8601 UTC format',
      ),
    ),
    published_on: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time disruption information is published on PTV website, in ISO 8601 UTC format',
      ),
    ),
    routes: v.pipe(
      v.array(V3DisruptionRouteSchema),
      v.description('Route relevant to a disruption (if applicable)'),
    ),
    stops: v.pipe(
      v.array(V3DisruptionStopSchema),
      v.description('Stop relevant to a disruption (if applicable)'),
    ),
    title: v.pipe(v.string(), v.description('Headline title summarising disruption information')),
    to_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which disruption ends, in ISO 8601 UTC format (returns null if unknown)',
      ),
    ),
    url: v.pipe(v.string(), v.description('URL of relevant article on PTV website')),
  }),
)

export type V3Disruption = v.InferOutput<typeof V3DisruptionSchema>

export const V3DepartureSchema = v.partial(
  v.object({
    at_platform: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
      ),
    ),
    departure_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
      ),
    ),
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    disruption_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Disruption information identifier(s)'),
    ),
    estimated_departure_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Real-time estimate of departure time and date in ISO 8601 UTC format'),
    ),
    flags: v.pipe(
      v.string(),
      v.description(
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
      ),
    ),
    platform_number: v.pipe(
      v.string(),
      v.description(
        'Platform number at stop (metropolitan train only; returns null for other modes)',
      ),
    ),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    run_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      ),
      v.metadata({ readOnly: true }),
    ),
    run_ref: v.pipe(v.string(), v.description('Alphanumeric trip/service run identifier')),
    scheduled_departure_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format'),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
  }),
)

export type V3Departure = v.InferOutput<typeof V3DepartureSchema>

export const V3BulkDeparturesRouteDirectionResponseSchema = v.partial(
  v.object({
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    direction_name: v.pipe(v.string(), v.description('Name of direction of travel')),
    route_id: v.pipe(v.string(), v.description('Route identifier')),
  }),
)

export type V3BulkDeparturesRouteDirectionResponse = v.InferOutput<
  typeof V3BulkDeparturesRouteDirectionResponseSchema
>

export const V3BulkDeparturesUpdateResponseSchema = v.partial(
  v.object({
    departures: v.pipe(
      v.array(V3DepartureSchema),
      v.description('Timetabled and real-time service departures'),
    ),
    requested_route_direction: V3BulkDeparturesRouteDirectionResponseSchema,
    route_direction: V3BulkDeparturesRouteDirectionResponseSchema,
    route_direction_status: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'The status of the route direction (changed | unchanged).\r\n            If changed, requests should change the requested_route_direction for the route_direction supplied.',
      ),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
  }),
)

export type V3BulkDeparturesUpdateResponse = v.InferOutput<
  typeof V3BulkDeparturesUpdateResponseSchema
>

export const V3VehicleDescriptorSchema = v.partial(
  v.object({
    air_conditioned: v.pipe(
      v.boolean(),
      v.description(
        'Indicator if vehicle is air conditioned. May be null. Only available for some tram runs.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'Vehicle description such as "6 Car Comeng", "6 Car Xtrapolis", "3 Car Comeng", "6 Car Siemens", "3 Car Siemens". May be null/empty.\r\n            Only available for some metropolitan train runs.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Operator identifier of the vehicle such as "26094". May be null/empty. Only available for some tram and bus runs.',
      ),
    ),
    length: v.pipe(
      v.string(),
      v.description('The length of the vehicle. Applies to CIS - Metro Trains'),
    ),
    low_floor: v.pipe(
      v.boolean(),
      v.description(
        'Indicator if vehicle has a low floor. May be null. Only available for some tram runs.',
      ),
    ),
    operator: v.pipe(
      v.string(),
      v.description(
        'Operator name of the vehicle such as "Metro Trains Melbourne", "Yarra Trams", "Ventura Bus Line", "CDC" or "Sita Bus Lines" . May be null/empty.\r\n            Only available for train, tram, v/line and some bus runs.',
      ),
    ),
    supplier: v.pipe(v.string(), v.description('Supplier of vehicle descriptor data.')),
  }),
)

export type V3VehicleDescriptor = v.InferOutput<typeof V3VehicleDescriptorSchema>

export const V3VehiclePositionSchema = v.partial(
  v.object({
    bearing: v.pipe(
      v.number(),
      v.description(
        'Compass bearing of the vehicle when known, clockwise from True North, i.e., 0 is North and 90 is East. May be null.\r\n            Only available for some bus runs.',
      ),
    ),
    datetime_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the vehicle position data was supplied.'),
    ),
    direction: v.pipe(v.string(), v.description('CIS - Metro Train Vehicle Location Direction')),
    easting: v.pipe(
      v.number(),
      v.description('CIS - Metro Train Vehicle Location Easting coordinate'),
    ),
    expiry_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('CIS - Metro Train Vehicle Location data expiry time'),
    ),
    latitude: v.pipe(
      v.number(),
      v.description(
        'Geographic coordinate of latitude of the vehicle when known. May be null.\r\n            Only available for some bus runs.',
      ),
    ),
    longitude: v.pipe(
      v.number(),
      v.description(
        'Geographic coordinate of longitude of the vehicle when known. \r\n            Only available for some bus runs.',
      ),
    ),
    northing: v.pipe(
      v.number(),
      v.description('CIS - Metro Train Vehicle Location Northing coordinate'),
    ),
    supplier: v.pipe(v.string(), v.description('Supplier of vehicle position data.')),
  }),
)

export type V3VehiclePosition = v.InferOutput<typeof V3VehiclePositionSchema>

export const V3RunSchema = v.partial(
  v.object({
    destination_name: v.pipe(v.string(), v.description('Name of destination of run')),
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    express_stop_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of remaining skipped/express stations for the run/service from a stop',
      ),
    ),
    final_stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('stop_id of final stop of run'),
    ),
    geopath: v.pipe(v.array(V2ObjectSchema), v.description('Geopath of the route')),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    run_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      ),
      v.metadata({ readOnly: true }),
    ),
    run_ref: v.pipe(v.string(), v.description('Alphanumeric trip/service run identifier')),
    run_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Chronological sequence of the trip/service run on the route in direction. Order ascendingly by this field to get chronological order (earliest first) of runs with the same route_id and direction_id.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of metropolitan train run; returns "scheduled" for other modes'),
    ),
    vehicle_descriptor: V3VehicleDescriptorSchema,
    vehicle_position: V3VehiclePositionSchema,
  }),
)

export type V3Run = v.InferOutput<typeof V3RunSchema>

export const V3StatusSchema = v.partial(
  v.object({
    health: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description('API system health status (0=offline, 1=online)'),
    ),
    version: v.pipe(v.string(), v.description('API Version number')),
  }),
)

export type V3Status = v.InferOutput<typeof V3StatusSchema>

export const V3BulkDeparturesStopResponseSchema = v.partial(
  v.object({
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    stop_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_suburb: v.pipe(v.string(), v.description('suburb of stop')),
  }),
)

export type V3BulkDeparturesStopResponse = v.InferOutput<typeof V3BulkDeparturesStopResponseSchema>

export const V3BulkDeparturesResponseSchema = v.partial(
  v.object({
    directions: v.pipe(v.array(V3DirectionSchema), v.description('Directions of travel of route')),
    disruptions: v.pipe(
      v.record(v.string(), V3DisruptionSchema),
      v.description('Disruption information applicable to relevant routes or stops'),
    ),
    responses: v.pipe(
      v.array(V3BulkDeparturesUpdateResponseSchema),
      v.description(
        'Contains departures for the requested stop and route(s). It includes details as to the route_direction and whether it is still valid.',
      ),
    ),
    routes: v.pipe(
      v.array(V2ObjectSchema),
      v.description(
        'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      ),
    ),
    runs: v.pipe(v.array(V3RunSchema), v.description('Individual trips/services of a route')),
    status: V3StatusSchema,
    stops: v.pipe(
      v.record(v.string(), V3BulkDeparturesStopResponseSchema),
      v.description('A train station, tram stop, bus stop, regional coach stop or Night Bus stop'),
    ),
  }),
)

export type V3BulkDeparturesResponse = v.InferOutput<typeof V3BulkDeparturesResponseSchema>

export const V3DeparturesBroadParametersSchema = v.partial(
  v.object({
    date_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      ),
    ),
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
      ),
    ),
    expand: v.pipe(
      v.array(
        v.picklist([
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
      v.description(
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
      ),
    ),
    gtfs: v.pipe(
      v.boolean(),
      v.description('Indicates that stop_id parameter will accept "GTFS stop_id" data'),
    ),
    include_cancelled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      ),
    ),
    include_geopath: v.pipe(
      v.boolean(),
      v.description('Indicates if the route geopath should be returned'),
    ),
    look_backwards: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      ),
    ),
    max_results: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum number of results returned'),
    ),
    platform_numbers: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Filter by platform number at stop'),
    ),
  }),
)

export type V3DeparturesBroadParameters = v.InferOutput<typeof V3DeparturesBroadParametersSchema>

export const V3StopModelSchema = v.partial(
  v.object({
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    stop_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Distance of stop from input location (in metres); returns 0 if no location is input',
      ),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    stop_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      ),
    ),
    stop_suburb: v.pipe(v.string(), v.description('suburb of stop')),
  }),
)

export type V3StopModel = v.InferOutput<typeof V3StopModelSchema>

export const V3DeparturesResponseSchema = v.partial(
  v.object({
    departures: v.pipe(
      v.array(V3DepartureSchema),
      v.description('Timetabled and real-time service departures'),
    ),
    directions: v.pipe(
      v.record(v.string(), V3DirectionSchema),
      v.description('Directions of travel of route'),
    ),
    disruptions: v.pipe(
      v.record(v.string(), V3DisruptionSchema),
      v.description('Disruption information applicable to relevant routes or stops'),
    ),
    routes: v.pipe(
      v.record(v.string(), V2ObjectSchema),
      v.description(
        'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      ),
    ),
    runs: v.pipe(
      v.record(v.string(), V3RunSchema),
      v.description('Individual trips/services of a route'),
    ),
    status: V3StatusSchema,
    stops: v.pipe(
      v.record(v.string(), V3StopModelSchema),
      v.description('A train station, tram stop, bus stop, regional coach stop or Night Bus stop'),
    ),
  }),
)

export type V3DeparturesResponse = v.InferOutput<typeof V3DeparturesResponseSchema>

export const V3DeparturesSpecificParametersSchema = v.partial(
  v.object({
    date_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      ),
    ),
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
      ),
    ),
    expand: v.pipe(
      v.array(
        v.picklist([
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
      v.description(
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
      ),
    ),
    gtfs: v.pipe(
      v.boolean(),
      v.description('Indicates that stop_id parameter will accept "GTFS stop_id" data'),
    ),
    include_cancelled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      ),
    ),
    include_geopath: v.pipe(
      v.boolean(),
      v.description('Indicates if the route geopath should be returned'),
    ),
    look_backwards: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      ),
    ),
    max_results: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum number of results returned'),
    ),
  }),
)

export type V3DeparturesSpecificParameters = v.InferOutput<
  typeof V3DeparturesSpecificParametersSchema
>

export const V3DirectionWithDescriptionSchema = v.partial(
  v.object({
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    direction_name: v.pipe(v.string(), v.description('Name of direction of travel')),
    route_direction_description: v.string(),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
  }),
)

export type V3DirectionWithDescription = v.InferOutput<typeof V3DirectionWithDescriptionSchema>

export const V3DirectionsResponseSchema = v.partial(
  v.object({
    directions: v.pipe(
      v.array(V3DirectionWithDescriptionSchema),
      v.description('Directions of travel of route'),
    ),
    status: V3StatusSchema,
  }),
)

export type V3DirectionsResponse = v.InferOutput<typeof V3DirectionsResponseSchema>

export const V3DisruptionModeSchema = v.partial(
  v.object({
    disruption_mode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Disruption mode identifier'),
    ),
    disruption_mode_name: v.pipe(v.string(), v.description('Name of disruption mode')),
  }),
)

export type V3DisruptionMode = v.InferOutput<typeof V3DisruptionModeSchema>

export const V3DisruptionModesResponseSchema = v.partial(
  v.object({
    disruption_modes: v.pipe(
      v.array(V3DisruptionModeSchema),
      v.description('Transport mode identifiers'),
    ),
    status: V3StatusSchema,
  }),
)

export type V3DisruptionModesResponse = v.InferOutput<typeof V3DisruptionModesResponseSchema>

export const V3DisruptionResponseSchema = v.partial(
  v.object({ disruption: V3DisruptionSchema, status: V3StatusSchema }),
)

export type V3DisruptionResponse = v.InferOutput<typeof V3DisruptionResponseSchema>

export const V3DisruptionsSchema = v.partial(
  v.object({
    ferry: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to ferry'),
    ),
    general: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to multiple route_types'),
    ),
    interstate_train: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to interstate train'),
    ),
    metro_bus: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to metropolitan bus'),
    ),
    metro_train: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to metropolitan train'),
    ),
    metro_tram: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to metropolitan tram'),
    ),
    night_bus: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to night bus'),
    ),
    regional_bus: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to regional bus'),
    ),
    regional_coach: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to V/Line coach'),
    ),
    regional_train: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to V/Line train'),
    ),
    school_bus: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to school bus'),
    ),
    skybus: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to skybus'),
    ),
    taxi: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to taxi'),
    ),
    telebus: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Subset of disruption information applicable to telebus services'),
    ),
  }),
)

export type V3Disruptions = v.InferOutput<typeof V3DisruptionsSchema>

export const V3DisruptionsResponseSchema = v.partial(
  v.object({ disruptions: V3DisruptionsSchema, status: V3StatusSchema }),
)

export type V3DisruptionsResponse = v.InferOutput<typeof V3DisruptionsResponseSchema>

export const V3DynamoDbTimetableSchema = v.partial(
  v.object({
    applicable_local_date: v.pipe(
      v.string(),
      v.description('Formated date string of applicable date'),
      v.metadata({ readOnly: true }),
    ),
    exists: v.pipe(
      v.boolean(),
      v.description(
        'True if the named table has been created in DynamoDB (i.e. at least one departure record has been loaded),\r\n            or false if there are no records for this date and transport type.',
      ),
    ),
    parser_mapping_version: v.pipe(
      v.string(),
      v.description('Diva Mapping Version used to load Parser into DynamoDB'),
    ),
    parser_version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Parser verison'),
    ),
    pt_mapping_version: v.pipe(
      v.string(),
      v.description('Diva Mapping Version used to load PT into DynamoDB'),
    ),
    pt_version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('PT version'),
    ),
    table_name: v.pipe(v.string(), v.description('Name of corresponding table in DynamoDB.')),
    transport_type: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
      v.description('A.k.a. Transport Mode (e.g. Train, Tram, Bus, V/Line, Nightrider)'),
    ),
  }),
)

export type V3DynamoDbTimetable = v.InferOutput<typeof V3DynamoDbTimetableSchema>

export const V3DynamoDbTimetablesReponseSchema = v.partial(
  v.object({ status: V3StatusSchema, timetables: v.array(V3DynamoDbTimetableSchema) }),
)

export type V3DynamoDbTimetablesReponse = v.InferOutput<typeof V3DynamoDbTimetablesReponseSchema>

export const V3ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Error message')),
      status: V3StatusSchema,
    }),
  ),
  v.description('An error response'),
)

export type V3ErrorResponse = v.InferOutput<typeof V3ErrorResponseSchema>

export const V3FareEstimateResponseSchema = v.any()

export type V3FareEstimateResponse = v.InferOutput<typeof V3FareEstimateResponseSchema>

export const V3GenerateDivaMappingResponseSchema = v.partial(
  v.object({
    mapping_version: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status: V3StatusSchema,
  }),
)

export type V3GenerateDivaMappingResponse = v.InferOutput<
  typeof V3GenerateDivaMappingResponseSchema
>

export const V3OutletSchema = v.partial(
  v.object({
    outlet_business: v.pipe(v.string(), v.description('The business name of the outlet')),
    outlet_business_hour_fri: v.pipe(v.string(), v.description('The business hours on Friday')),
    outlet_business_hour_mon: v.pipe(v.string(), v.description('The business hours on Monday')),
    outlet_business_hour_sat: v.pipe(v.string(), v.description('The business hours on Saturday')),
    outlet_business_hour_sun: v.pipe(v.string(), v.description('The business hours on Sunday')),
    outlet_business_hour_thur: v.pipe(v.string(), v.description('The business hours on Thursday')),
    outlet_business_hour_tue: v.pipe(v.string(), v.description('The business hours on Tuesday')),
    outlet_business_hour_wed: v.pipe(v.string(), v.description('The business hours on Wednesday')),
    outlet_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at outlet'),
    ),
    outlet_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at outlet'),
    ),
    outlet_name: v.pipe(v.string(), v.description('The location name of the outlet')),
    outlet_notes: v.pipe(
      v.string(),
      v.description(
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
      ),
    ),
    outlet_postcode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The postcode for the outlet'),
    ),
    outlet_slid_spid: v.pipe(v.string(), v.description('The SLID / SPID')),
    outlet_suburb: v.pipe(v.string(), v.description('The city/municipality the outlet is in')),
  }),
)

export type V3Outlet = v.InferOutput<typeof V3OutletSchema>

export const V3OutletGeolocationSchema = v.partial(
  v.object({
    outlet_business: v.pipe(v.string(), v.description('The business name of the outlet')),
    outlet_business_hour_fri: v.pipe(v.string(), v.description('The business hours on Friday')),
    outlet_business_hour_mon: v.pipe(v.string(), v.description('The business hours on Monday')),
    outlet_business_hour_sat: v.pipe(v.string(), v.description('The business hours on Saturday')),
    outlet_business_hour_sun: v.pipe(v.string(), v.description('The business hours on Sunday')),
    outlet_business_hour_thur: v.pipe(v.string(), v.description('The business hours on Thursday')),
    outlet_business_hour_tue: v.pipe(v.string(), v.description('The business hours on Tuesday')),
    outlet_business_hour_wed: v.pipe(v.string(), v.description('The business hours on Wednesday')),
    outlet_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
      ),
    ),
    outlet_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at outlet'),
    ),
    outlet_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at outlet'),
    ),
    outlet_name: v.pipe(v.string(), v.description('The location name of the outlet')),
    outlet_notes: v.pipe(
      v.string(),
      v.description(
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
      ),
    ),
    outlet_postcode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The postcode for the outlet'),
    ),
    outlet_slid_spid: v.pipe(v.string(), v.description('The SLID / SPID')),
    outlet_suburb: v.pipe(v.string(), v.description('The city/municipality the outlet is in')),
  }),
)

export type V3OutletGeolocation = v.InferOutput<typeof V3OutletGeolocationSchema>

export const V3OutletGeolocationParametersSchema = v.partial(
  v.object({
    max_distance: v.pipe(
      v.number(),
      v.description(
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters (default = 300)',
      ),
    ),
    max_results: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum number of results returned (default = 30)'),
    ),
  }),
)

export type V3OutletGeolocationParameters = v.InferOutput<
  typeof V3OutletGeolocationParametersSchema
>

export const V3OutletGeolocationResponseSchema = v.partial(
  v.object({
    outlets: v.pipe(v.array(V3OutletGeolocationSchema), v.description('myki ticket outlets')),
    status: V3StatusSchema,
  }),
)

export type V3OutletGeolocationResponse = v.InferOutput<typeof V3OutletGeolocationResponseSchema>

export const V3OutletParametersSchema = v.partial(
  v.object({
    max_results: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum number of results returned (default = 30)'),
    ),
  }),
)

export type V3OutletParameters = v.InferOutput<typeof V3OutletParametersSchema>

export const V3OutletResponseSchema = v.partial(
  v.object({
    outlets: v.pipe(v.array(V3OutletSchema), v.description('myki ticket outlets')),
    status: V3StatusSchema,
  }),
)

export type V3OutletResponse = v.InferOutput<typeof V3OutletResponseSchema>

export const V3PatternDepartureSchema = v.partial(
  v.object({
    at_platform: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
      ),
    ),
    departure_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
      ),
    ),
    direction_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Direction of travel identifier'),
    ),
    disruption_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Disruption information identifier(s)'),
    ),
    estimated_departure_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Real-time estimate of departure time and date in ISO 8601 UTC format'),
    ),
    flags: v.pipe(
      v.string(),
      v.description(
        'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
      ),
    ),
    platform_number: v.pipe(
      v.string(),
      v.description(
        'Platform number at stop (metropolitan train only; returns null for other modes)',
      ),
    ),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    run_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
      ),
      v.metadata({ readOnly: true }),
    ),
    run_ref: v.pipe(v.string(), v.description('Alphanumeric trip/service run identifier')),
    scheduled_departure_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format'),
    ),
    skipped_stops: v.pipe(
      v.array(V3StopModelSchema),
      v.description('The stops to be skipped following the current departure in order.'),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
  }),
)

export type V3PatternDeparture = v.InferOutput<typeof V3PatternDepartureSchema>

export const V3ResultOutletSchema = v.partial(
  v.object({
    outlet_business: v.pipe(v.string(), v.description('The business name of the outlet')),
    outlet_business_hour_fri: v.pipe(v.string(), v.description('The business hours on Friday')),
    outlet_business_hour_mon: v.pipe(v.string(), v.description('The business hours on Monday')),
    outlet_business_hour_sat: v.pipe(v.string(), v.description('The business hours on Saturday')),
    outlet_business_hour_sun: v.pipe(v.string(), v.description('The business hours on Sunday')),
    outlet_business_hour_thur: v.pipe(v.string(), v.description('The business hours on Thursday')),
    outlet_business_hour_tue: v.pipe(v.string(), v.description('The business hours on Tuesday')),
    outlet_business_hour_wed: v.pipe(v.string(), v.description('The business hours on Wednesday')),
    outlet_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Distance of outlet from input location (in metres); returns 0 if no location is input',
      ),
    ),
    outlet_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at outlet'),
    ),
    outlet_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at outlet'),
    ),
    outlet_name: v.pipe(v.string(), v.description('The location name of the outlet')),
    outlet_notes: v.pipe(
      v.string(),
      v.description(
        "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
      ),
    ),
    outlet_postcode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The postcode for the outlet'),
    ),
    outlet_slid_spid: v.pipe(v.string(), v.description('The SLID / SPID')),
    outlet_suburb: v.pipe(v.string(), v.description('The city/municipality the outlet is in')),
  }),
)

export type V3ResultOutlet = v.InferOutput<typeof V3ResultOutletSchema>

export const V3RouteServiceStatusSchema = v.partial(
  v.object({
    description: v.string(),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type V3RouteServiceStatus = v.InferOutput<typeof V3RouteServiceStatusSchema>

export const V3ResultRouteSchema = v.partial(
  v.object({
    route_gtfs_id: v.pipe(v.string(), v.description('GTFS Identifer of the route')),
    route_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Route identifier'),
    ),
    route_name: v.pipe(v.string(), v.description('Name of route')),
    route_number: v.pipe(
      v.string(),
      v.description('Route number presented to public (nb. not route_id)'),
    ),
    route_service_status: V3RouteServiceStatusSchema,
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
  }),
)

export type V3ResultRoute = v.InferOutput<typeof V3ResultRouteSchema>

export const V3ResultStopSchema = v.partial(
  v.object({
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    routes: v.pipe(
      v.array(V3ResultRouteSchema),
      v.description('List of routes travelling through the stop'),
    ),
    stop_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Distance of stop from input location (in metres); returns 0 if no location is input',
      ),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    stop_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      ),
    ),
    stop_suburb: v.pipe(v.string(), v.description('suburb of stop')),
  }),
)

export type V3ResultStop = v.InferOutput<typeof V3ResultStopSchema>

export const V3RouteDeparturesSpecificParametersSchema = v.partial(
  v.object({
    date_utc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      ),
    ),
    expand: v.pipe(
      v.array(
        v.picklist([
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
      v.description(
        'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
      ),
    ),
    include_cancelled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
      ),
    ),
    include_geopath: v.pipe(
      v.boolean(),
      v.description('Indicates if the route geopath should be returned'),
    ),
    look_backwards: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
      ),
    ),
    max_results: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum number of results returned'),
    ),
    scheduled_timetables: v.pipe(
      v.boolean(),
      v.description(
        'When set to true, all timetable information returned by Chronos will be sourced from the scheduled timetables,\r\n            while when set to false (default state), the operational timetables will be used where available.',
      ),
    ),
    train_scheduled_timetables: v.pipe(
      v.boolean(),
      v.description('DEPRECATED - use `scheduled_timetables` instead'),
    ),
  }),
)

export type V3RouteDeparturesSpecificParameters = v.InferOutput<
  typeof V3RouteDeparturesSpecificParametersSchema
>

export const V3RouteResponseSchema = v.partial(
  v.object({ route: V2ObjectSchema, status: V3StatusSchema }),
)

export type V3RouteResponse = v.InferOutput<typeof V3RouteResponseSchema>

export const V3RouteTypeSchema = v.partial(
  v.object({
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    route_type_name: v.pipe(v.string(), v.description('Name of transport mode')),
  }),
)

export type V3RouteType = v.InferOutput<typeof V3RouteTypeSchema>

export const V3RouteTypesResponseSchema = v.partial(
  v.object({
    route_types: v.pipe(v.array(V3RouteTypeSchema), v.description('Transport mode identifiers')),
    status: V3StatusSchema,
  }),
)

export type V3RouteTypesResponse = v.InferOutput<typeof V3RouteTypesResponseSchema>

export const V3RunResponseSchema = v.partial(v.object({ run: V3RunSchema, status: V3StatusSchema }))

export type V3RunResponse = v.InferOutput<typeof V3RunResponseSchema>

export const V3RunsResponseSchema = v.partial(
  v.object({
    runs: v.pipe(v.array(V3RunSchema), v.description('Individual trips/services of a route')),
    status: V3StatusSchema,
  }),
)

export type V3RunsResponse = v.InferOutput<typeof V3RunsResponseSchema>

export const V3SearchParametersSchema = v.partial(
  v.object({
    include_addresses: v.pipe(
      v.boolean(),
      v.description('Placeholder for future development; currently unavailable'),
    ),
    include_outlets: v.pipe(
      v.boolean(),
      v.description('Indicates if outlets will be returned in response (default = true)'),
    ),
    latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Filter by geographic coordinate of latitude'),
    ),
    longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Filter by geographic coordinate of longitude'),
    ),
    match_route_by_suburb: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether to find routes by suburbs in the search term (default = true)',
      ),
    ),
    match_stop_by_gtfs_stop_id: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether to search for stops according to a metlink stop ID (default = false)',
      ),
    ),
    match_stop_by_suburb: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether to find stops by suburbs in the search term (default = true)',
      ),
    ),
    max_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters',
      ),
    ),
    route_types: v.pipe(
      v.array(v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)])),
      v.description(
        'Filter by route_type; values returned via RouteTypes API (note: stops and routes are ordered by route_types specified)',
      ),
    ),
  }),
)

export type V3SearchParameters = v.InferOutput<typeof V3SearchParametersSchema>

export const V3SearchResultSchema = v.partial(
  v.object({
    outlets: v.pipe(v.array(V3ResultOutletSchema), v.description('myki ticket outlets')),
    routes: v.pipe(
      v.array(V3ResultRouteSchema),
      v.description(
        'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      ),
    ),
    status: V3StatusSchema,
    stops: v.pipe(
      v.array(V3ResultStopSchema),
      v.description(
        'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
      ),
    ),
  }),
)

export type V3SearchResult = v.InferOutput<typeof V3SearchResultSchema>

export const V3SiriReferenceDataDetailSchema = v.partial(
  v.object({
    direction_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    route_number_short: v.pipe(v.string(), v.description('Route number')),
    route_type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tracking_supplier_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Authority (Upstream SIRI provider) of a route and direction'),
    ),
  }),
)

export type V3SiriReferenceDataDetail = v.InferOutput<typeof V3SiriReferenceDataDetailSchema>

export const V3SiriStopsRefsDictionarySchema = v.partial(
  v.object({
    stop_point_refs: v.pipe(
      v.record(v.string(), V3SiriReferenceDataDetailSchema),
      v.metadata({ readOnly: true }),
    ),
    unmatched_stop_point_refs: v.pipe(
      v.record(v.string(), v.string()),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type V3SiriStopsRefsDictionary = v.InferOutput<typeof V3SiriStopsRefsDictionarySchema>

export const V3SiriDirectionRefsDictionarySchema = v.partial(
  v.object({
    direction_refs: v.pipe(
      v.record(v.string(), V3SiriStopsRefsDictionarySchema),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type V3SiriDirectionRefsDictionary = v.InferOutput<
  typeof V3SiriDirectionRefsDictionarySchema
>

export const V3SiriDownstreamSubscriptionTopicSchema = v.partial(
  v.object({
    direction_ref: v.union([
      v.literal(1),
      v.literal(2),
      v.literal(5),
      v.literal(10),
      v.literal(16),
      v.literal(32),
      v.literal(65),
      v.literal(130),
    ]),
    line_ref: v.string(),
    route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  }),
)

export type V3SiriDownstreamSubscriptionTopic = v.InferOutput<
  typeof V3SiriDownstreamSubscriptionTopicSchema
>

export const V3SiriDownstreamSubscriptionSchema = v.partial(
  v.object({
    consumer_address: v.string(),
    initial_termination_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message_type: v.union([v.literal(0), v.literal(1)]),
    preview_interval: v.string(),
    siri_format: v.union([v.literal(0), v.literal(1)]),
    siri_version: v.pipe(v.string(), v.regex(/1.3|2.0/)),
    subscriber_ref: v.string(),
    subscription_ref: v.string(),
    topics: v.array(V3SiriDownstreamSubscriptionTopicSchema),
    validity_period_end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    validity_period_start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type V3SiriDownstreamSubscription = v.InferOutput<typeof V3SiriDownstreamSubscriptionSchema>

export const V3SiriDownstreamSubscriptionDeleteRequestSchema = v.object({
  subscriber_ref: v.pipe(v.string(), v.description('Siri Subscriber Ref')),
  subscription_ref: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Siri Subscription Reference(s) - Unique to a Subscriber Ref.\r\n            If `null`, then all subscriptions will be terminated for the referenced Subscriber.',
      ),
    ),
  ),
})

export type V3SiriDownstreamSubscriptionDeleteRequest = v.InferOutput<
  typeof V3SiriDownstreamSubscriptionDeleteRequestSchema
>

export const V3SiriDownstreamSubscriptionResponseSchema = v.partial(
  v.object({
    valid_until: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The Data Horizon of Chronos'),
    ),
  }),
)

export type V3SiriDownstreamSubscriptionResponse = v.InferOutput<
  typeof V3SiriDownstreamSubscriptionResponseSchema
>

export const V3SiriSubscriptionTopicSchema = v.object({
  direction_ref: v.optional(
    v.pipe(
      v.union([
        v.literal(1),
        v.literal(2),
        v.literal(5),
        v.literal(10),
        v.literal(16),
        v.literal(32),
        v.literal(65),
        v.literal(130),
      ]),
      v.description(
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
      ),
    ),
  ),
  line_ref: v.pipe(v.string(), v.description('Siri LineRef')),
  route_type: v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    v.description('Route Type eg. 0 (Train) 1 (Tram) 2 (Bus) 3 (Vline) 4 (NightRider)'),
  ),
})

export type V3SiriSubscriptionTopic = v.InferOutput<typeof V3SiriSubscriptionTopicSchema>

export const V3SiriEstimatedTimetableSubscriptionRequestSchema = v.object({
  consumer_address: v.pipe(
    v.string(),
    v.description('Siri Consumer Address - Baseline and Updates will be sent to this address'),
  ),
  initial_termination_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Siri Initial Termination Time - Expiry of the subscription'),
  ),
  preview_interval: v.pipe(v.string(), v.description('Siri Preview Interval')),
  siri_format: v.pipe(
    v.union([v.literal(0), v.literal(1)]),
    v.description("Siri Message Format 'xml' or 'json'"),
  ),
  siri_version: v.pipe(
    v.pipe(v.string(), v.regex(/1.3|2.0/)),
    v.description("Siri Message Version '1.3' or '2.0'"),
  ),
  subscriber_ref: v.pipe(v.string(), v.description('Siri Subscriber Ref')),
  subscription_ref: v.pipe(
    v.string(),
    v.description('Siri Subscription Ref - Unique to a Subscriber Ref'),
  ),
  topics: v.array(V3SiriSubscriptionTopicSchema),
})

export type V3SiriEstimatedTimetableSubscriptionRequest = v.InferOutput<
  typeof V3SiriEstimatedTimetableSubscriptionRequestSchema
>

export const V3SiriLineRefSchema = v.object({
  direction_ref: v.optional(
    v.pipe(
      v.union([
        v.literal(1),
        v.literal(2),
        v.literal(5),
        v.literal(10),
        v.literal(16),
        v.literal(32),
        v.literal(65),
        v.literal(130),
      ]),
      v.description(
        'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
      ),
    ),
  ),
  line_ref: v.pipe(v.string(), v.description('Siri LineRef')),
})

export type V3SiriLineRef = v.InferOutput<typeof V3SiriLineRefSchema>

export const V3SiriLineRefDirectionRefStopPointRefSchema = v.object({
  direction_ref: v.pipe(
    v.union([
      v.literal(1),
      v.literal(2),
      v.literal(5),
      v.literal(10),
      v.literal(16),
      v.literal(32),
      v.literal(65),
      v.literal(130),
    ]),
    v.description(
      'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
    ),
  ),
  line_ref: v.pipe(v.string(), v.description('Siri LineRef')),
  stop_point_ref: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Siri StopPointRef'),
  ),
})

export type V3SiriLineRefDirectionRefStopPointRef = v.InferOutput<
  typeof V3SiriLineRefDirectionRefStopPointRefSchema
>

export const V3SiriLineRefDirectionRefsDictionarySchema = v.partial(
  v.object({
    direction_refs: v.record(v.string(), v.array(V3SiriReferenceDataDetailSchema)),
    unmatched_direction_refs: v.record(v.string(), v.string()),
  }),
)

export type V3SiriLineRefDirectionRefsDictionary = v.InferOutput<
  typeof V3SiriLineRefDirectionRefsDictionarySchema
>

export const V3SiriLineRefMappingsResponseSchema = v.partial(
  v.object({
    line_refs: v.record(v.string(), V3SiriLineRefDirectionRefsDictionarySchema),
    mapping_version: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status: V3StatusSchema,
  }),
)

export type V3SiriLineRefMappingsResponse = v.InferOutput<
  typeof V3SiriLineRefMappingsResponseSchema
>

export const V3SiriLineRefsRequestSchema = v.object({
  line_refs: v.optional(v.array(V3SiriLineRefSchema)),
  mapping_version: v.pipe(
    v.string(),
    v.description(
      'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
    ),
  ),
})

export type V3SiriLineRefsRequest = v.InferOutput<typeof V3SiriLineRefsRequestSchema>

export const V3SiriProductionTimetableSubscriptionRequestSchema = v.object({
  consumer_address: v.pipe(
    v.string(),
    v.description('Siri Consumer Address - Baseline and Updates will be sent to this address'),
  ),
  end_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Siri End Time of the Validity Period'),
  ),
  initial_termination_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Siri Initial Termination Time - Expiry of the subscription'),
  ),
  siri_format: v.pipe(
    v.union([v.literal(0), v.literal(1)]),
    v.description("Siri Message Format 'xml' or 'json'"),
  ),
  siri_version: v.pipe(
    v.pipe(v.string(), v.regex(/1.3|2.0/)),
    v.description("Siri Message Version '1.3' or '2.0'"),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Siri Start Time of the Validity Period'),
  ),
  subscriber_ref: v.pipe(v.string(), v.description('Siri Subscriber Ref')),
  subscription_ref: v.pipe(
    v.string(),
    v.description('Siri Subscription Ref - Unique to a Subscriber Ref'),
  ),
  topics: v.array(V3SiriSubscriptionTopicSchema),
})

export type V3SiriProductionTimetableSubscriptionRequest = v.InferOutput<
  typeof V3SiriProductionTimetableSubscriptionRequestSchema
>

export const V3StopPointSchema = v.partial(
  v.object({
    stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type V3StopPoint = v.InferOutput<typeof V3StopPointSchema>

export const V3SiriReferenceDataMappingsResponseSchema = v.partial(
  v.object({
    line_refs: v.pipe(
      v.record(v.string(), V3SiriDirectionRefsDictionarySchema),
      v.description('SIRI LineRef'),
      v.metadata({ readOnly: true }),
    ),
    mapping_version: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status: V3StatusSchema,
    stop_point_refs: v.pipe(
      v.record(v.string(), V3StopPointSchema),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type V3SiriReferenceDataMappingsResponse = v.InferOutput<
  typeof V3SiriReferenceDataMappingsResponseSchema
>

export const V3SiriReferenceDataRequestSchema = v.object({
  date_utc: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
      ),
    ),
  ),
  line_refs: v.array(V3SiriLineRefDirectionRefStopPointRefSchema),
  mapping_version: v.pipe(
    v.string(),
    v.description(
      'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
    ),
  ),
  stop_point_refs: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Siri StopPointRef'),
    ),
  ),
})

export type V3SiriReferenceDataRequest = v.InferOutput<typeof V3SiriReferenceDataRequestSchema>

export const V3StopAccessibilityWheelchairSchema = v.partial(
  v.object({
    accessible_ramp: v.boolean(),
    low_ticket_counter: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is at least one low ticket counter at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      ),
    ),
    manouvering: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is a space for mobility device to board on or off a transport mode',
      ),
    ),
    parking: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is at least one accessible parking spot at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      ),
    ),
    raised_platform: v.pipe(
      v.boolean(),
      v.description('Indicates if there is a raised platform to board a train'),
    ),
    raised_platform_shelther: v.pipe(
      v.boolean(),
      v.description('Indicates if there is shelter near the raised platform'),
    ),
    ramp: v.pipe(
      v.boolean(),
      v.description('Indicates if there are ramps (&lt;1:14) at the stop/platform'),
    ),
    secondary_path: v.pipe(
      v.boolean(),
      v.description('Indicates if there is a path beyond the stop which is accessible'),
    ),
    steep_ramp: v.pipe(
      v.boolean(),
      v.description('Indicates if there are ramps (&gt;1:14) at the stop/platform'),
    ),
    telephone: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is at least one accessible telephone at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      ),
    ),
    toilet: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is at least one accessible toilet at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      ),
    ),
  }),
)

export type V3StopAccessibilityWheelchair = v.InferOutput<
  typeof V3StopAccessibilityWheelchairSchema
>

export const V3StopAccessibilitySchema = v.partial(
  v.object({
    audio_customer_information: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is at least one audio customer information at the stop/platform',
      ),
    ),
    escalator: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there is at least one accessible escalator at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
      ),
    ),
    hearing_loop: v.pipe(
      v.boolean(),
      v.description('Indicates if there is a hearing loop facility at the stop/platform'),
    ),
    lift: v.pipe(
      v.boolean(),
      v.description('Indicates if there is an elevator at the stop/platform'),
    ),
    lighting: v.pipe(v.boolean(), v.description('Indicates if there is lighting at the stop')),
    platform_number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Indicates the platform number for xivic information (Platform 0 indicates general stop facilities)',
      ),
    ),
    stairs: v.pipe(
      v.boolean(),
      v.description('Indicates if there are stairs available in the stop'),
    ),
    stop_accessible: v.pipe(v.boolean(), v.description('Indicates if the stop is accessible')),
    tactile_ground_surface_indicator: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there are tactile tiles (also known as tactile ground surface indicators, or TGSIs) at the stop',
      ),
    ),
    waiting_room: v.pipe(
      v.boolean(),
      v.description('Indicates if there is a general waiting area at the stop'),
    ),
    wheelchair: V3StopAccessibilityWheelchairSchema,
  }),
)

export type V3StopAccessibility = v.InferOutput<typeof V3StopAccessibilitySchema>

export const V3StopAmenityDetailsSchema = v.partial(
  v.object({
    car_parking: v.pipe(
      v.string(),
      v.description('The number of free car parking spots at the stop'),
    ),
    cctv: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if there are CCTV (i.e. closed circuit television) cameras at the stop',
      ),
    ),
    taxi_rank: v.pipe(
      v.boolean(),
      v.description('Indicates if there is a taxi rank at or near the stop'),
    ),
    toilet: v.pipe(
      v.boolean(),
      v.description('Indicates if there is a public toilet at or near the stop'),
    ),
  }),
)

export type V3StopAmenityDetails = v.InferOutput<typeof V3StopAmenityDetailsSchema>

export const V3StopBasicSchema = v.partial(
  v.object({
    stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stop_name: v.string(),
  }),
)

export type V3StopBasic = v.InferOutput<typeof V3StopBasicSchema>

export const V3StopGpsSchema = v.partial(
  v.object({
    latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
  }),
)

export type V3StopGps = v.InferOutput<typeof V3StopGpsSchema>

export const V3StopLocationSchema = v.partial(v.object({ gps: V3StopGpsSchema }))

export type V3StopLocation = v.InferOutput<typeof V3StopLocationSchema>

export const V3StopStaffingSchema = v.partial(
  v.object({
    fri_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    fri_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    fri_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    fri_pm_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    mon_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    mon_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    mon_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    mon_pm_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    ph_additional_text: v.pipe(v.string(), v.description('Stop staffing hours')),
    ph_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    ph_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    sat_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    sat_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    sat_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    sat_pm_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    sun_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    sun_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    sun_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    sun_pm_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    thu_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    thu_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    thu_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    thu_pm_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    tue_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    tue_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    tue_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    tue_pm_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    wed_am_from: v.pipe(v.string(), v.description('Stop staffing hours')),
    wed_am_to: v.pipe(v.string(), v.description('Stop staffing hours')),
    wed_pm_To: v.pipe(v.string(), v.description('Stop staffing hours')),
    wed_pm_from: v.pipe(v.string(), v.description('Stop staffing hours')),
  }),
)

export type V3StopStaffing = v.InferOutput<typeof V3StopStaffingSchema>

export const V3StopDetailsSchema = v.partial(
  v.object({
    disruption_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Disruption information identifier(s)'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    routes: v.pipe(v.array(V2ObjectSchema), v.description('Routes travelling through the stop')),
    station_description: v.pipe(
      v.string(),
      v.description('The definition applicable to the station_type; returns null for V/Line train'),
    ),
    station_type: v.pipe(
      v.string(),
      v.description(
        'Type of metropolitan train station (i.e. "Premium", "Host" or "Unstaffed" station); returns null for V/Line train',
      ),
    ),
    stop_accessibility: V3StopAccessibilitySchema,
    stop_amenities: V3StopAmenityDetailsSchema,
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_location: V3StopLocationSchema,
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_staffing: V3StopStaffingSchema,
  }),
)

export type V3StopDetails = v.InferOutput<typeof V3StopDetailsSchema>

export const V3StopGeosearchSchema = v.partial(
  v.object({
    disruption_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Disruption information identifier(s)'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    routes: v.pipe(
      v.array(V2ObjectSchema),
      v.description('List of routes travelling through the stop'),
    ),
    stop_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Distance of stop from input location (in metres); returns 0 if no location is input',
      ),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    stop_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      ),
    ),
    stop_suburb: v.pipe(v.string(), v.description('suburb of stop')),
  }),
)

export type V3StopGeosearch = v.InferOutput<typeof V3StopGeosearchSchema>

export const V3StopTicketSchema = v.partial(
  v.object({
    is_free_fare_zone: v.pipe(
      v.boolean(),
      v.description('Indicates whether the stop is inside the free fare zone'),
    ),
    ticket_checks: v.boolean(),
    ticket_machine: v.boolean(),
    ticket_type: v.pipe(
      v.string(),
      v.description('Indicates the ticket type for the stop (myki, paper or both)'),
    ),
    ticket_zones: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    vline_reservation: v.boolean(),
    zone: v.pipe(v.string(), v.description('Description of the zone')),
  }),
)

export type V3StopTicket = v.InferOutput<typeof V3StopTicketSchema>

export const V3StopOnRouteSchema = v.partial(
  v.object({
    disruption_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Disruption information identifier(s)'),
    ),
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    stop_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      ),
    ),
    stop_suburb: v.pipe(v.string(), v.description('suburb of stop')),
    stop_ticket: V3StopTicketSchema,
  }),
)

export type V3StopOnRoute = v.InferOutput<typeof V3StopOnRouteSchema>

export const V3StopResponseSchema = v.partial(
  v.object({
    disruptions: v.pipe(
      v.record(v.string(), V3DisruptionSchema),
      v.description('Disruption information applicable to relevant routes or stops'),
    ),
    status: V3StatusSchema,
    stop: V3StopDetailsSchema,
  }),
)

export type V3StopResponse = v.InferOutput<typeof V3StopResponseSchema>

export const V3StoppingPatternStopSchema = v.partial(
  v.object({
    route_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Transport mode identifier'),
    ),
    stop_distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Distance of stop from input location (in metres); returns 0 if no location is input',
      ),
    ),
    stop_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Stop identifier'),
    ),
    stop_landmark: v.pipe(v.string(), v.description('Landmark in proximity of stop')),
    stop_latitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of latitude at stop'),
    ),
    stop_longitude: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Geographic coordinate of longitude at stop'),
    ),
    stop_name: v.pipe(v.string(), v.description('Name of stop')),
    stop_sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
      ),
    ),
    stop_suburb: v.pipe(v.string(), v.description('suburb of stop')),
    stop_ticket: V3StopTicketSchema,
  }),
)

export type V3StoppingPatternStop = v.InferOutput<typeof V3StoppingPatternStopSchema>

export const V3StoppingPatternSchema = v.partial(
  v.object({
    departures: v.pipe(
      v.array(V3PatternDepartureSchema),
      v.description('Timetabled and real-time service departures'),
    ),
    directions: v.pipe(
      v.record(v.string(), V3DirectionSchema),
      v.description('Directions of travel of route'),
    ),
    disruptions: v.pipe(
      v.array(V3DisruptionSchema),
      v.description('Disruption information applicable to relevant routes or stops'),
    ),
    routes: v.pipe(
      v.record(v.string(), V2ObjectSchema),
      v.description(
        'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
      ),
    ),
    runs: v.pipe(
      v.record(v.string(), V3RunSchema),
      v.description('Individual trips/services of a route'),
    ),
    status: V3StatusSchema,
    stops: v.pipe(
      v.record(v.string(), V3StoppingPatternStopSchema),
      v.description('A train station, tram stop, bus stop, regional coach stop or Night Bus stop'),
    ),
  }),
)

export type V3StoppingPattern = v.InferOutput<typeof V3StoppingPatternSchema>

export const V3StopsByDistanceResponseSchema = v.partial(
  v.object({
    disruptions: v.pipe(
      v.record(v.string(), V3DisruptionSchema),
      v.description('Disruption information applicable to relevant routes or stops'),
    ),
    status: V3StatusSchema,
    stops: v.pipe(
      v.array(V3StopGeosearchSchema),
      v.description(
        'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
      ),
    ),
  }),
)

export type V3StopsByDistanceResponse = v.InferOutput<typeof V3StopsByDistanceResponseSchema>

export const V3StopsOnRouteResponseSchema = v.partial(
  v.object({
    disruptions: v.pipe(
      v.record(v.string(), V3DisruptionSchema),
      v.description('Disruption information applicable to relevant routes or stops'),
    ),
    geopath: v.pipe(v.array(V2ObjectSchema), v.description('GeoPath for the route')),
    status: V3StatusSchema,
    stops: v.pipe(
      v.array(V3StopOnRouteSchema),
      v.description(
        'Train stations, tram stops, bus stops, regional coach stops or Night Bus stops',
      ),
    ),
  }),
)

export type V3StopsOnRouteResponse = v.InferOutput<typeof V3StopsOnRouteResponseSchema>

export const getV3DeparturesRouteTypeRouteTypeStopStopIdHandler = defineHandler({
  param: v.object({
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
    stop_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      platform_numbers: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      direction_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      gtfs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      date_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      include_cancelled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      look_backwards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      include_geopath: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3DeparturesResponseSchema,
})

export const getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdHandler = defineHandler({
  param: v.object({
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
    stop_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    route_id: v.string(),
  }),
  query: v.partial(
    v.object({
      direction_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      gtfs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      date_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      include_cancelled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      look_backwards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      include_geopath: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3DeparturesResponseSchema,
})

export const getV3DirectionsRouteRouteIdHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
  response: V3DirectionsResponseSchema,
})

export const getV3DirectionsDirectionIdHandler = defineHandler({
  param: v.object({
    direction_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
  response: V3DirectionsResponseSchema,
})

export const getV3DirectionsDirectionIdRouteTypeRouteTypeHandler = defineHandler({
  param: v.object({
    direction_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
  }),
  query: v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
  response: V3DirectionsResponseSchema,
})

export const getV3DisruptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      route_types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
        ),
      ),
      disruption_modes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
              v.literal(11),
              v.literal(12),
              v.literal(13),
              v.literal(14),
              v.literal(100),
            ]),
          ),
        ),
      ),
      disruption_status: v.picklist(['current', 'planned']),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsModesHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
  response: V3DisruptionModesResponseSchema,
})

export const getV3DisruptionsRouteRouteIdHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      disruption_status: v.picklist(['current', 'planned']),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsRouteRouteIdStopStopIdHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    stop_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      disruption_status: v.picklist(['current', 'planned']),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsStopStopIdHandler = defineHandler({
  param: v.object({
    stop_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      disruption_status: v.picklist(['current', 'planned']),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3DisruptionsResponseSchema,
})

export const getV3DisruptionsDisruptionIdHandler = defineHandler({
  param: v.object({
    disruption_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
  response: V3DisruptionResponseSchema,
})

export const getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneHandler = defineHandler({
  param: v.object({
    minZone: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxZone: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      journey_touch_on_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      journey_touch_off_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      is_journey_in_free_tram_zone: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      travelled_route_types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
        ),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3FareEstimateResponseSchema,
})

export const getV3OutletsHandler = defineHandler({
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3OutletResponseSchema,
})

export const getV3OutletsLocationLatitudeLongitudeHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  query: v.partial(
    v.object({
      max_distance: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3OutletGeolocationResponseSchema,
})

export const getV3PatternRunRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: v.object({
    run_ref: v.string(),
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
  }),
  query: v.object({
    expand: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
    stop_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    date_utc: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    include_skipped_stops: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_geopath: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    token: v.optional(v.string()),
    devid: v.optional(v.string()),
    signature: v.optional(v.string()),
  }),
  response: V3StoppingPatternSchema,
})

export const getV3RouteTypesHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
  response: V3RouteTypesResponseSchema,
})

export const getV3RoutesHandler = defineHandler({
  query: v.partial(
    v.object({
      route_types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
        ),
      ),
      route_name: v.string(),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3RouteResponseSchema,
})

export const getV3RoutesRouteIdHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      include_geopath: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      geopath_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3RouteResponseSchema,
})

export const getV3RunsRouteRouteIdHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
      ),
      date_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3RunsResponseSchema,
})

export const getV3RunsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
  }),
  query: v.object({
    expand: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
    ),
    date_utc: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    token: v.optional(v.string()),
    devid: v.optional(v.string()),
    signature: v.optional(v.string()),
  }),
  response: V3RunsResponseSchema,
})

export const getV3RunsRunRefHandler = defineHandler({
  param: v.object({ run_ref: v.string() }),
  query: v.object({
    expand: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
    ),
    date_utc: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    include_geopath: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    token: v.optional(v.string()),
    devid: v.optional(v.string()),
    signature: v.optional(v.string()),
  }),
  response: V3RunsResponseSchema,
})

export const getV3RunsRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: v.object({
    run_ref: v.string(),
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
  }),
  query: v.object({
    expand: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
    ),
    date_utc: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    include_geopath: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    token: v.optional(v.string()),
    devid: v.optional(v.string()),
    signature: v.optional(v.string()),
  }),
  response: V3RunResponseSchema,
})

export const getV3SearchSearchTermHandler = defineHandler({
  param: v.object({ search_term: v.string() }),
  query: v.partial(
    v.object({
      route_types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
        ),
      ),
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      max_distance: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      include_addresses: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_outlets: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      match_stop_by_suburb: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      match_route_by_suburb: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      match_stop_by_gtfs_stop_id: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3SearchResultSchema,
})

export const getV3StopsLocationLatitudeLongitudeHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  query: v.partial(
    v.object({
      route_types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
        ),
      ),
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max_distance: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      stop_disruptions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3StopsByDistanceResponseSchema,
})

export const getV3StopsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: v.object({
    route_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
  }),
  query: v.partial(
    v.object({
      direction_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      stop_disruptions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_geopath: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      geopath_utc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3StopsOnRouteResponseSchema,
})

export const getV3StopsStopIdRouteTypeRouteTypeHandler = defineHandler({
  param: v.object({
    stop_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    route_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    ),
  }),
  query: v.partial(
    v.object({
      stop_location: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stop_amenities: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stop_accessibility: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stop_contact: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stop_ticket: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      gtfs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stop_staffing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stop_disruptions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      token: v.string(),
      devid: v.string(),
      signature: v.string(),
    }),
  ),
  response: V3StopResponseSchema,
})
