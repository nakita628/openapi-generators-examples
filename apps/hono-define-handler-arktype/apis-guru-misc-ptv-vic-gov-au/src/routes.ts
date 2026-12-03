import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const V2ObjectSchema = type({})

export type V2Object = typeof V2ObjectSchema.infer

export const V2VoidSchema = type({})

export type V2Void = typeof V2VoidSchema.infer

export const V3StopDepartureRequestRouteDirectionSchema = type({
  'direction_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Direction of travel identifier; values returned by Directions API - v3/directions'),
  direction_name: type('string').describe(
    'Name of direction of travel; values returned by Directions API - v3/directions',
  ),
  'route_id?': type('string').describe(
    'Identifier of route; values returned by Routes API - v3/routes',
  ),
})

export type V3StopDepartureRequestRouteDirection =
  typeof V3StopDepartureRequestRouteDirectionSchema.infer

export const V3StopDepartureRequestSchema = type({
  'gtfs?': type('boolean').describe(
    'Indicates that stop_id parameter will accept "GTFS stop_id" data and route_directions[x].route_id parameters will accept route_gtfs_id data',
  ),
  'max_results?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Maximum number of results returned'),
  route_directions: type(V3StopDepartureRequestRouteDirectionSchema)
    .array()
    .describe('The route directions to find departures for at this stop.'),
  'route_type?': type('0 | 1 | 2 | 3 | 4').describe(
    'Number identifying transport mode; values returned via RouteTypes API',
  ),
  'stop_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Identifier of stop; values returned by Stops API'),
})

export type V3StopDepartureRequest = typeof V3StopDepartureRequestSchema.infer

export const V3BulkDeparturesRequestSchema = type({
  'date_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
  ),
  'expand?': type(
    "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
  )
    .array()
    .describe(
      'List objects to be returned in full (i.e. expanded) - options include: all, stop, route, run, direction, disruption, none',
    ),
  'include_cancelled?': type('boolean').describe(
    'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
  ),
  'include_geopath?': type('boolean').describe('Indicates if the route geopath should be returned'),
  'look_backwards?': type('boolean').describe(
    'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
  ),
  requests: type(V3StopDepartureRequestSchema).array().describe('Collection of departure requests'),
})

export type V3BulkDeparturesRequest = typeof V3BulkDeparturesRequestSchema.infer

export const V3DirectionSchema = type({
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'direction_name?': type('string').describe('Name of direction of travel'),
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
})

export type V3Direction = typeof V3DirectionSchema.infer

export const V3DisruptionDirectionSchema = type({
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'direction_name?': type('string').describe('Name of direction of travel'),
  'route_direction_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Route and direction of travel combination identifier'),
  'service_time?': type('string').describe(
    'Time of service to which disruption applies, in 24 hour clock format (HH:MM:SS) AEDT/AEST; returns null if disruption applies to multiple (or no) services',
  ),
})

export type V3DisruptionDirection = typeof V3DisruptionDirectionSchema.infer

export const V3DisruptionRouteSchema = type({
  'direction?': V3DisruptionDirectionSchema,
  'route_gtfs_id?': type('string').describe('GTFS Identifer of the route'),
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'route_name?': type('string').describe('Name of route'),
  'route_number?': type('string').describe('Route number presented to public (i.e. not route_id)'),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
})

export type V3DisruptionRoute = typeof V3DisruptionRouteSchema.infer

export const V3DisruptionStopSchema = type({
  'stop_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stop_name?': 'string',
})

export type V3DisruptionStop = typeof V3DisruptionStopSchema.infer

export const V3DisruptionSchema = type({
  'colour?': 'string',
  'description?': type('string').describe('Description of the disruption'),
  'display_on_board?': 'boolean',
  'display_status?': 'boolean',
  'disruption_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Disruption information identifier'),
  'disruption_status?': type('string').describe(
    'Status of the disruption (e.g. "Planned", "Current")',
  ),
  'disruption_type?': type('string').describe('Type of disruption'),
  'from_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time at which disruption begins, in ISO 8601 UTC format'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time disruption information was last updated by PTV, in ISO 8601 UTC format',
  ),
  'published_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time disruption information is published on PTV website, in ISO 8601 UTC format',
  ),
  'routes?': type(V3DisruptionRouteSchema)
    .array()
    .describe('Route relevant to a disruption (if applicable)'),
  'stops?': type(V3DisruptionStopSchema)
    .array()
    .describe('Stop relevant to a disruption (if applicable)'),
  'title?': type('string').describe('Headline title summarising disruption information'),
  'to_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which disruption ends, in ISO 8601 UTC format (returns null if unknown)',
  ),
  'url?': type('string').describe('URL of relevant article on PTV website'),
})

export type V3Disruption = typeof V3DisruptionSchema.infer

export const V3DepartureSchema = type({
  'at_platform?': type('boolean').describe(
    'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
  ),
  'departure_sequence?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
  ),
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'disruption_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Disruption information identifier(s)'),
  'estimated_departure_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Real-time estimate of departure time and date in ISO 8601 UTC format'),
  'flags?': type('string').describe(
    'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
  ),
  'platform_number?': type('string').describe(
    'Platform number at stop (metropolitan train only; returns null for other modes)',
  ),
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'run_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
  ),
  'run_ref?': type('string').describe('Alphanumeric trip/service run identifier'),
  'scheduled_departure_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format'),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
})

export type V3Departure = typeof V3DepartureSchema.infer

export const V3BulkDeparturesRouteDirectionResponseSchema = type({
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'direction_name?': type('string').describe('Name of direction of travel'),
  'route_id?': type('string').describe('Route identifier'),
})

export type V3BulkDeparturesRouteDirectionResponse =
  typeof V3BulkDeparturesRouteDirectionResponseSchema.infer

export const V3BulkDeparturesUpdateResponseSchema = type({
  'departures?': type(V3DepartureSchema)
    .array()
    .describe('Timetabled and real-time service departures'),
  'requested_route_direction?': V3BulkDeparturesRouteDirectionResponseSchema,
  'route_direction?': V3BulkDeparturesRouteDirectionResponseSchema,
  'route_direction_status?': type('0 | 1').describe(
    'The status of the route direction (changed | unchanged).\r\n            If changed, requests should change the requested_route_direction for the route_direction supplied.',
  ),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
})

export type V3BulkDeparturesUpdateResponse = typeof V3BulkDeparturesUpdateResponseSchema.infer

export const V3VehicleDescriptorSchema = type({
  'air_conditioned?': type('boolean').describe(
    'Indicator if vehicle is air conditioned. May be null. Only available for some tram runs.',
  ),
  'description?': type('string').describe(
    'Vehicle description such as "6 Car Comeng", "6 Car Xtrapolis", "3 Car Comeng", "6 Car Siemens", "3 Car Siemens". May be null/empty.\r\n            Only available for some metropolitan train runs.',
  ),
  'id?': type('string').describe(
    'Operator identifier of the vehicle such as "26094". May be null/empty. Only available for some tram and bus runs.',
  ),
  'length?': type('string').describe('The length of the vehicle. Applies to CIS - Metro Trains'),
  'low_floor?': type('boolean').describe(
    'Indicator if vehicle has a low floor. May be null. Only available for some tram runs.',
  ),
  'operator?': type('string').describe(
    'Operator name of the vehicle such as "Metro Trains Melbourne", "Yarra Trams", "Ventura Bus Line", "CDC" or "Sita Bus Lines" . May be null/empty.\r\n            Only available for train, tram, v/line and some bus runs.',
  ),
  'supplier?': type('string').describe('Supplier of vehicle descriptor data.'),
})

export type V3VehicleDescriptor = typeof V3VehicleDescriptorSchema.infer

export const V3VehiclePositionSchema = type({
  'bearing?': type('number').describe(
    'Compass bearing of the vehicle when known, clockwise from True North, i.e., 0 is North and 90 is East. May be null.\r\n            Only available for some bus runs.',
  ),
  'datetime_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the vehicle position data was supplied.'),
  'direction?': type('string').describe('CIS - Metro Train Vehicle Location Direction'),
  'easting?': type('number').describe('CIS - Metro Train Vehicle Location Easting coordinate'),
  'expiry_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CIS - Metro Train Vehicle Location data expiry time'),
  'latitude?': type('number').describe(
    'Geographic coordinate of latitude of the vehicle when known. May be null.\r\n            Only available for some bus runs.',
  ),
  'longitude?': type('number').describe(
    'Geographic coordinate of longitude of the vehicle when known. \r\n            Only available for some bus runs.',
  ),
  'northing?': type('number').describe('CIS - Metro Train Vehicle Location Northing coordinate'),
  'supplier?': type('string').describe('Supplier of vehicle position data.'),
})

export type V3VehiclePosition = typeof V3VehiclePositionSchema.infer

export const V3RunSchema = type({
  'destination_name?': type('string').describe('Name of destination of run'),
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'express_stop_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of remaining skipped/express stations for the run/service from a stop'),
  'final_stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'stop_id of final stop of run',
  ),
  'geopath?': type(V2ObjectSchema).array().describe('Geopath of the route'),
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'run_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
  ),
  'run_ref?': type('string').describe('Alphanumeric trip/service run identifier'),
  'run_sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Chronological sequence of the trip/service run on the route in direction. Order ascendingly by this field to get chronological order (earliest first) of runs with the same route_id and direction_id.',
  ),
  'status?': type('string').describe(
    'Status of metropolitan train run; returns "scheduled" for other modes',
  ),
  'vehicle_descriptor?': V3VehicleDescriptorSchema,
  'vehicle_position?': V3VehiclePositionSchema,
})

export type V3Run = typeof V3RunSchema.infer

export const V3StatusSchema = type({
  'health?': type('0 | 1').describe('API system health status (0=offline, 1=online)'),
  'version?': type('string').describe('API Version number'),
})

export type V3Status = typeof V3StatusSchema.infer

export const V3BulkDeparturesStopResponseSchema = type({
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'stop_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
  'stop_name?': type('string').describe('Name of stop'),
  'stop_suburb?': type('string').describe('suburb of stop'),
})

export type V3BulkDeparturesStopResponse = typeof V3BulkDeparturesStopResponseSchema.infer

export const V3BulkDeparturesResponseSchema = type({
  'directions?': type(V3DirectionSchema).array().describe('Directions of travel of route'),
  'disruptions?': type({ '[string]': V3DisruptionSchema }).describe(
    'Disruption information applicable to relevant routes or stops',
  ),
  'responses?': type(V3BulkDeparturesUpdateResponseSchema)
    .array()
    .describe(
      'Contains departures for the requested stop and route(s). It includes details as to the route_direction and whether it is still valid.',
    ),
  'routes?': type(V2ObjectSchema)
    .array()
    .describe('Train lines, tram routes, bus routes, regional coach routes, Night Bus routes'),
  'runs?': type(V3RunSchema).array().describe('Individual trips/services of a route'),
  'status?': V3StatusSchema,
  'stops?': type({ '[string]': V3BulkDeparturesStopResponseSchema }).describe(
    'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
  ),
})

export type V3BulkDeparturesResponse = typeof V3BulkDeparturesResponseSchema.infer

export const V3DeparturesBroadParametersSchema = type({
  'date_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
  ),
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
  ),
  'expand?': type(
    "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
  )
    .array()
    .describe(
      'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    ),
  'gtfs?': type('boolean').describe(
    'Indicates that stop_id parameter will accept "GTFS stop_id" data',
  ),
  'include_cancelled?': type('boolean').describe(
    'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
  ),
  'include_geopath?': type('boolean').describe('Indicates if the route geopath should be returned'),
  'look_backwards?': type('boolean').describe(
    'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
  ),
  'max_results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned',
  ),
  'platform_numbers?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Filter by platform number at stop'),
})

export type V3DeparturesBroadParameters = typeof V3DeparturesBroadParametersSchema.infer

export const V3StopModelSchema = type({
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'stop_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Distance of stop from input location (in metres); returns 0 if no location is input',
    ),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'stop_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
  'stop_name?': type('string').describe('Name of stop'),
  'stop_sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
  ),
  'stop_suburb?': type('string').describe('suburb of stop'),
})

export type V3StopModel = typeof V3StopModelSchema.infer

export const V3DeparturesResponseSchema = type({
  'departures?': type(V3DepartureSchema)
    .array()
    .describe('Timetabled and real-time service departures'),
  'directions?': type({ '[string]': V3DirectionSchema }).describe('Directions of travel of route'),
  'disruptions?': type({ '[string]': V3DisruptionSchema }).describe(
    'Disruption information applicable to relevant routes or stops',
  ),
  'routes?': type({ '[string]': V2ObjectSchema }).describe(
    'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
  ),
  'runs?': type({ '[string]': V3RunSchema }).describe('Individual trips/services of a route'),
  'status?': V3StatusSchema,
  'stops?': type({ '[string]': V3StopModelSchema }).describe(
    'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
  ),
})

export type V3DeparturesResponse = typeof V3DeparturesResponseSchema.infer

export const V3DeparturesSpecificParametersSchema = type({
  'date_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
  ),
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Filter by identifier of direction of travel; values returned by Directions API - /v3/directions/route/{route_id}',
  ),
  'expand?': type(
    "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
  )
    .array()
    .describe(
      'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    ),
  'gtfs?': type('boolean').describe(
    'Indicates that stop_id parameter will accept "GTFS stop_id" data',
  ),
  'include_cancelled?': type('boolean').describe(
    'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
  ),
  'include_geopath?': type('boolean').describe('Indicates if the route geopath should be returned'),
  'look_backwards?': type('boolean').describe(
    'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
  ),
  'max_results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned',
  ),
})

export type V3DeparturesSpecificParameters = typeof V3DeparturesSpecificParametersSchema.infer

export const V3DirectionWithDescriptionSchema = type({
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'direction_name?': type('string').describe('Name of direction of travel'),
  'route_direction_description?': 'string',
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
})

export type V3DirectionWithDescription = typeof V3DirectionWithDescriptionSchema.infer

export const V3DirectionsResponseSchema = type({
  'directions?': type(V3DirectionWithDescriptionSchema)
    .array()
    .describe('Directions of travel of route'),
  'status?': V3StatusSchema,
})

export type V3DirectionsResponse = typeof V3DirectionsResponseSchema.infer

export const V3DisruptionModeSchema = type({
  'disruption_mode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Disruption mode identifier',
  ),
  'disruption_mode_name?': type('string').describe('Name of disruption mode'),
})

export type V3DisruptionMode = typeof V3DisruptionModeSchema.infer

export const V3DisruptionModesResponseSchema = type({
  'disruption_modes?': type(V3DisruptionModeSchema).array().describe('Transport mode identifiers'),
  'status?': V3StatusSchema,
})

export type V3DisruptionModesResponse = typeof V3DisruptionModesResponseSchema.infer

export const V3DisruptionResponseSchema = type({
  'disruption?': V3DisruptionSchema,
  'status?': V3StatusSchema,
})

export type V3DisruptionResponse = typeof V3DisruptionResponseSchema.infer

export const V3DisruptionsSchema = type({
  'ferry?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to ferry'),
  'general?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to multiple route_types'),
  'interstate_train?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to interstate train'),
  'metro_bus?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to metropolitan bus'),
  'metro_train?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to metropolitan train'),
  'metro_tram?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to metropolitan tram'),
  'night_bus?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to night bus'),
  'regional_bus?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to regional bus'),
  'regional_coach?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to V/Line coach'),
  'regional_train?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to V/Line train'),
  'school_bus?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to school bus'),
  'skybus?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to skybus'),
  'taxi?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to taxi'),
  'telebus?': type(V3DisruptionSchema)
    .array()
    .describe('Subset of disruption information applicable to telebus services'),
})

export type V3Disruptions = typeof V3DisruptionsSchema.infer

export const V3DisruptionsResponseSchema = type({
  'disruptions?': V3DisruptionsSchema,
  'status?': V3StatusSchema,
})

export type V3DisruptionsResponse = typeof V3DisruptionsResponseSchema.infer

export const V3DynamoDbTimetableSchema = type({
  'applicable_local_date?': type('string').describe('Formated date string of applicable date'),
  'exists?': type('boolean').describe(
    'True if the named table has been created in DynamoDB (i.e. at least one departure record has been loaded),\r\n            or false if there are no records for this date and transport type.',
  ),
  'parser_mapping_version?': type('string').describe(
    'Diva Mapping Version used to load Parser into DynamoDB',
  ),
  'parser_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Parser verison'),
  'pt_mapping_version?': type('string').describe(
    'Diva Mapping Version used to load PT into DynamoDB',
  ),
  'pt_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('PT version'),
  'table_name?': type('string').describe('Name of corresponding table in DynamoDB.'),
  'transport_type?': type('0 | 1 | 2 | 3 | 4').describe(
    'A.k.a. Transport Mode (e.g. Train, Tram, Bus, V/Line, Nightrider)',
  ),
})

export type V3DynamoDbTimetable = typeof V3DynamoDbTimetableSchema.infer

export const V3DynamoDbTimetablesReponseSchema = type({
  'status?': V3StatusSchema,
  'timetables?': type(V3DynamoDbTimetableSchema).array(),
})

export type V3DynamoDbTimetablesReponse = typeof V3DynamoDbTimetablesReponseSchema.infer

export const V3ErrorResponseSchema = type({
  'message?': type('string').describe('Error message'),
  'status?': V3StatusSchema,
}).describe('An error response')

export type V3ErrorResponse = typeof V3ErrorResponseSchema.infer

export const V3FareEstimateResponseSchema = type('unknown')

export type V3FareEstimateResponse = typeof V3FareEstimateResponseSchema.infer

export const V3GenerateDivaMappingResponseSchema = type({
  'mapping_version?': 'string',
  'status?': V3StatusSchema,
})

export type V3GenerateDivaMappingResponse = typeof V3GenerateDivaMappingResponseSchema.infer

export const V3OutletSchema = type({
  'outlet_business?': type('string').describe('The business name of the outlet'),
  'outlet_business_hour_fri?': type('string').describe('The business hours on Friday'),
  'outlet_business_hour_mon?': type('string').describe('The business hours on Monday'),
  'outlet_business_hour_sat?': type('string').describe('The business hours on Saturday'),
  'outlet_business_hour_sun?': type('string').describe('The business hours on Sunday'),
  'outlet_business_hour_thur?': type('string').describe('The business hours on Thursday'),
  'outlet_business_hour_tue?': type('string').describe('The business hours on Tuesday'),
  'outlet_business_hour_wed?': type('string').describe('The business hours on Wednesday'),
  'outlet_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at outlet'),
  'outlet_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at outlet'),
  'outlet_name?': type('string').describe('The location name of the outlet'),
  'outlet_notes?': type('string').describe(
    "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
  ),
  'outlet_postcode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The postcode for the outlet',
  ),
  'outlet_slid_spid?': type('string').describe('The SLID / SPID'),
  'outlet_suburb?': type('string').describe('The city/municipality the outlet is in'),
})

export type V3Outlet = typeof V3OutletSchema.infer

export const V3OutletGeolocationSchema = type({
  'outlet_business?': type('string').describe('The business name of the outlet'),
  'outlet_business_hour_fri?': type('string').describe('The business hours on Friday'),
  'outlet_business_hour_mon?': type('string').describe('The business hours on Monday'),
  'outlet_business_hour_sat?': type('string').describe('The business hours on Saturday'),
  'outlet_business_hour_sun?': type('string').describe('The business hours on Sunday'),
  'outlet_business_hour_thur?': type('string').describe('The business hours on Thursday'),
  'outlet_business_hour_tue?': type('string').describe('The business hours on Tuesday'),
  'outlet_business_hour_wed?': type('string').describe('The business hours on Wednesday'),
  'outlet_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Distance of outlet from input location (in metres); returns 0 if no location is input',
    ),
  'outlet_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at outlet'),
  'outlet_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at outlet'),
  'outlet_name?': type('string').describe('The location name of the outlet'),
  'outlet_notes?': type('string').describe(
    "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
  ),
  'outlet_postcode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The postcode for the outlet',
  ),
  'outlet_slid_spid?': type('string').describe('The SLID / SPID'),
  'outlet_suburb?': type('string').describe('The city/municipality the outlet is in'),
})

export type V3OutletGeolocation = typeof V3OutletGeolocationSchema.infer

export const V3OutletGeolocationParametersSchema = type({
  'max_distance?': type('number').describe(
    'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters (default = 300)',
  ),
  'max_results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned (default = 30)',
  ),
})

export type V3OutletGeolocationParameters = typeof V3OutletGeolocationParametersSchema.infer

export const V3OutletGeolocationResponseSchema = type({
  'outlets?': type(V3OutletGeolocationSchema).array().describe('myki ticket outlets'),
  'status?': V3StatusSchema,
})

export type V3OutletGeolocationResponse = typeof V3OutletGeolocationResponseSchema.infer

export const V3OutletParametersSchema = type({
  'max_results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned (default = 30)',
  ),
})

export type V3OutletParameters = typeof V3OutletParametersSchema.infer

export const V3OutletResponseSchema = type({
  'outlets?': type(V3OutletSchema).array().describe('myki ticket outlets'),
  'status?': V3StatusSchema,
})

export type V3OutletResponse = typeof V3OutletResponseSchema.infer

export const V3PatternDepartureSchema = type({
  'at_platform?': type('boolean').describe(
    'Indicates if the metropolitan train service is at the platform at the time of query; returns false for other modes',
  ),
  'departure_sequence?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Chronological sequence for the departures in a run. Order ascendingly by this field to get chronological order (earliest first) of departures with the same run_ref. NOTE, this field is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4',
  ),
  'direction_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Direction of travel identifier',
  ),
  'disruption_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Disruption information identifier(s)'),
  'estimated_departure_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Real-time estimate of departure time and date in ISO 8601 UTC format'),
  'flags?': type('string').describe(
    'Flag indicating special condition for run (e.g. RR Reservations Required, GC Guaranteed Connection, DOO Drop Off Only, PUO Pick Up Only, MO Mondays only, TU Tuesdays only, WE Wednesdays only, TH Thursdays only, FR Fridays only, SS School days only; ignore E flag)',
  ),
  'platform_number?': type('string').describe(
    'Platform number at stop (metropolitan train only; returns null for other modes)',
  ),
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'run_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Numeric trip/service run identifier. Defaults to -1 when run identifier is Alphanumeric',
  ),
  'run_ref?': type('string').describe('Alphanumeric trip/service run identifier'),
  'scheduled_departure_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled (i.e. timetabled) departure time and date in ISO 8601 UTC format'),
  'skipped_stops?': type(V3StopModelSchema)
    .array()
    .describe('The stops to be skipped following the current departure in order.'),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
})

export type V3PatternDeparture = typeof V3PatternDepartureSchema.infer

export const V3ResultOutletSchema = type({
  'outlet_business?': type('string').describe('The business name of the outlet'),
  'outlet_business_hour_fri?': type('string').describe('The business hours on Friday'),
  'outlet_business_hour_mon?': type('string').describe('The business hours on Monday'),
  'outlet_business_hour_sat?': type('string').describe('The business hours on Saturday'),
  'outlet_business_hour_sun?': type('string').describe('The business hours on Sunday'),
  'outlet_business_hour_thur?': type('string').describe('The business hours on Thursday'),
  'outlet_business_hour_tue?': type('string').describe('The business hours on Tuesday'),
  'outlet_business_hour_wed?': type('string').describe('The business hours on Wednesday'),
  'outlet_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Distance of outlet from input location (in metres); returns 0 if no location is input',
    ),
  'outlet_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at outlet'),
  'outlet_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at outlet'),
  'outlet_name?': type('string').describe('The location name of the outlet'),
  'outlet_notes?': type('string').describe(
    "Any additional notes for the outlet such as 'Buy pre-loaded myki cards only'. May be null/empty.",
  ),
  'outlet_postcode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The postcode for the outlet',
  ),
  'outlet_slid_spid?': type('string').describe('The SLID / SPID'),
  'outlet_suburb?': type('string').describe('The city/municipality the outlet is in'),
})

export type V3ResultOutlet = typeof V3ResultOutletSchema.infer

export const V3RouteServiceStatusSchema = type({
  'description?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type V3RouteServiceStatus = typeof V3RouteServiceStatusSchema.infer

export const V3ResultRouteSchema = type({
  'route_gtfs_id?': type('string').describe('GTFS Identifer of the route'),
  'route_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Route identifier',
  ),
  'route_name?': type('string').describe('Name of route'),
  'route_number?': type('string').describe('Route number presented to public (nb. not route_id)'),
  'route_service_status?': V3RouteServiceStatusSchema,
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
})

export type V3ResultRoute = typeof V3ResultRouteSchema.infer

export const V3ResultStopSchema = type({
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'routes?': type(V3ResultRouteSchema)
    .array()
    .describe('List of routes travelling through the stop'),
  'stop_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Distance of stop from input location (in metres); returns 0 if no location is input',
    ),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'stop_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
  'stop_name?': type('string').describe('Name of stop'),
  'stop_sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
  ),
  'stop_suburb?': type('string').describe('suburb of stop'),
})

export type V3ResultStop = typeof V3ResultStopSchema.infer

export const V3RouteDeparturesSpecificParametersSchema = type({
  'date_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
  ),
  'expand?': type(
    "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
  )
    .array()
    .describe(
      'List of objects to be returned in full (i.e. expanded) - options include: All, Stop, Route, Run, Direction, Disruption, VehiclePosition, VehicleDescriptor or None.\r\n            Run must be expanded to receive VehiclePosition and VehicleDescriptor information.',
    ),
  'include_cancelled?': type('boolean').describe(
    'Indicates if cancelled services (if they exist) are returned (default = false) - metropolitan train only',
  ),
  'include_geopath?': type('boolean').describe('Indicates if the route geopath should be returned'),
  'look_backwards?': type('boolean').describe(
    'Indicates if filtering runs (and their departures) to those that arrive at destination before date_utc (default = false). Requires max_results &gt; 0.',
  ),
  'max_results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned',
  ),
  'scheduled_timetables?': type('boolean').describe(
    'When set to true, all timetable information returned by Chronos will be sourced from the scheduled timetables,\r\n            while when set to false (default state), the operational timetables will be used where available.',
  ),
  'train_scheduled_timetables?': type('boolean').describe(
    'DEPRECATED - use `scheduled_timetables` instead',
  ),
})

export type V3RouteDeparturesSpecificParameters =
  typeof V3RouteDeparturesSpecificParametersSchema.infer

export const V3RouteResponseSchema = type({ 'route?': V2ObjectSchema, 'status?': V3StatusSchema })

export type V3RouteResponse = typeof V3RouteResponseSchema.infer

export const V3RouteTypeSchema = type({
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'route_type_name?': type('string').describe('Name of transport mode'),
})

export type V3RouteType = typeof V3RouteTypeSchema.infer

export const V3RouteTypesResponseSchema = type({
  'route_types?': type(V3RouteTypeSchema).array().describe('Transport mode identifiers'),
  'status?': V3StatusSchema,
})

export type V3RouteTypesResponse = typeof V3RouteTypesResponseSchema.infer

export const V3RunResponseSchema = type({ 'run?': V3RunSchema, 'status?': V3StatusSchema })

export type V3RunResponse = typeof V3RunResponseSchema.infer

export const V3RunsResponseSchema = type({
  'runs?': type(V3RunSchema).array().describe('Individual trips/services of a route'),
  'status?': V3StatusSchema,
})

export type V3RunsResponse = typeof V3RunsResponseSchema.infer

export const V3SearchParametersSchema = type({
  'include_addresses?': type('boolean').describe(
    'Placeholder for future development; currently unavailable',
  ),
  'include_outlets?': type('boolean').describe(
    'Indicates if outlets will be returned in response (default = true)',
  ),
  'latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Filter by geographic coordinate of latitude'),
  'longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Filter by geographic coordinate of longitude'),
  'match_route_by_suburb?': type('boolean').describe(
    'Indicates whether to find routes by suburbs in the search term (default = true)',
  ),
  'match_stop_by_gtfs_stop_id?': type('boolean').describe(
    'Indicates whether to search for stops according to a metlink stop ID (default = false)',
  ),
  'match_stop_by_suburb?': type('boolean').describe(
    'Indicates whether to find stops by suburbs in the search term (default = true)',
  ),
  'max_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Filter by maximum distance (in metres) from location specified via latitude and longitude parameters',
    ),
  'route_types?': type('0 | 1 | 2 | 3 | 4')
    .array()
    .describe(
      'Filter by route_type; values returned via RouteTypes API (note: stops and routes are ordered by route_types specified)',
    ),
})

export type V3SearchParameters = typeof V3SearchParametersSchema.infer

export const V3SearchResultSchema = type({
  'outlets?': type(V3ResultOutletSchema).array().describe('myki ticket outlets'),
  'routes?': type(V3ResultRouteSchema)
    .array()
    .describe('Train lines, tram routes, bus routes, regional coach routes, Night Bus routes'),
  'status?': V3StatusSchema,
  'stops?': type(V3ResultStopSchema)
    .array()
    .describe('Train stations, tram stops, bus stops, regional coach stops or Night Bus stops'),
})

export type V3SearchResult = typeof V3SearchResultSchema.infer

export const V3SiriReferenceDataDetailSchema = type({
  'direction_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'route_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'route_number_short?': type('string').describe('Route number'),
  'route_type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tracking_supplier_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Authority (Upstream SIRI provider) of a route and direction'),
})

export type V3SiriReferenceDataDetail = typeof V3SiriReferenceDataDetailSchema.infer

export const V3SiriStopsRefsDictionarySchema = type({
  'stop_point_refs?': type({ '[string]': V3SiriReferenceDataDetailSchema }),
  'unmatched_stop_point_refs?': type({ '[string]': 'string' }),
})

export type V3SiriStopsRefsDictionary = typeof V3SiriStopsRefsDictionarySchema.infer

export const V3SiriDirectionRefsDictionarySchema = type({
  'direction_refs?': type({ '[string]': V3SiriStopsRefsDictionarySchema }),
})

export type V3SiriDirectionRefsDictionary = typeof V3SiriDirectionRefsDictionarySchema.infer

export const V3SiriDownstreamSubscriptionTopicSchema = type({
  'direction_ref?': '1 | 2 | 5 | 10 | 16 | 32 | 65 | 130',
  'line_ref?': 'string',
  'route_type?': '0 | 1 | 2 | 3 | 4',
})

export type V3SiriDownstreamSubscriptionTopic = typeof V3SiriDownstreamSubscriptionTopicSchema.infer

export const V3SiriDownstreamSubscriptionSchema = type({
  'consumer_address?': 'string',
  'initial_termination_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'message_type?': '0 | 1',
  'preview_interval?': 'string',
  'siri_format?': '0 | 1',
  'siri_version?': type('string').and(/1.3|2.0/),
  'subscriber_ref?': 'string',
  'subscription_ref?': 'string',
  'topics?': type(V3SiriDownstreamSubscriptionTopicSchema).array(),
  'validity_period_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validity_period_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type V3SiriDownstreamSubscription = typeof V3SiriDownstreamSubscriptionSchema.infer

export const V3SiriDownstreamSubscriptionDeleteRequestSchema = type({
  subscriber_ref: type('string').describe('Siri Subscriber Ref'),
  'subscription_ref?': type('string[]').describe(
    'Siri Subscription Reference(s) - Unique to a Subscriber Ref.\r\n            If `null`, then all subscriptions will be terminated for the referenced Subscriber.',
  ),
})

export type V3SiriDownstreamSubscriptionDeleteRequest =
  typeof V3SiriDownstreamSubscriptionDeleteRequestSchema.infer

export const V3SiriDownstreamSubscriptionResponseSchema = type({
  'valid_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Data Horizon of Chronos'),
})

export type V3SiriDownstreamSubscriptionResponse =
  typeof V3SiriDownstreamSubscriptionResponseSchema.infer

export const V3SiriSubscriptionTopicSchema = type({
  'direction_ref?': type('1 | 2 | 5 | 10 | 16 | 32 | 65 | 130').describe(
    'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
  ),
  line_ref: type('string').describe('Siri LineRef'),
  route_type: type('0 | 1 | 2 | 3 | 4').describe(
    'Route Type eg. 0 (Train) 1 (Tram) 2 (Bus) 3 (Vline) 4 (NightRider)',
  ),
})

export type V3SiriSubscriptionTopic = typeof V3SiriSubscriptionTopicSchema.infer

export const V3SiriEstimatedTimetableSubscriptionRequestSchema = type({
  consumer_address: type('string').describe(
    'Siri Consumer Address - Baseline and Updates will be sent to this address',
  ),
  initial_termination_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Siri Initial Termination Time - Expiry of the subscription'),
  preview_interval: type('string').describe('Siri Preview Interval'),
  siri_format: type('0 | 1').describe("Siri Message Format 'xml' or 'json'"),
  siri_version: type('string')
    .and(/1.3|2.0/)
    .describe("Siri Message Version '1.3' or '2.0'"),
  subscriber_ref: type('string').describe('Siri Subscriber Ref'),
  subscription_ref: type('string').describe('Siri Subscription Ref - Unique to a Subscriber Ref'),
  topics: type(V3SiriSubscriptionTopicSchema).array(),
})

export type V3SiriEstimatedTimetableSubscriptionRequest =
  typeof V3SiriEstimatedTimetableSubscriptionRequestSchema.infer

export const V3SiriLineRefSchema = type({
  'direction_ref?': type('1 | 2 | 5 | 10 | 16 | 32 | 65 | 130').describe(
    'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
  ),
  line_ref: type('string').describe('Siri LineRef'),
})

export type V3SiriLineRef = typeof V3SiriLineRefSchema.infer

export const V3SiriLineRefDirectionRefStopPointRefSchema = type({
  direction_ref: type('1 | 2 | 5 | 10 | 16 | 32 | 65 | 130').describe(
    'Siri DirectionRef  (in, out, up, down, clockwise, counterclockwise, Inbound, Outbound)',
  ),
  line_ref: type('string').describe('Siri LineRef'),
  stop_point_ref: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Siri StopPointRef',
  ),
})

export type V3SiriLineRefDirectionRefStopPointRef =
  typeof V3SiriLineRefDirectionRefStopPointRefSchema.infer

export const V3SiriLineRefDirectionRefsDictionarySchema = type({
  'direction_refs?': type({ '[string]': type(V3SiriReferenceDataDetailSchema).array() }),
  'unmatched_direction_refs?': type({ '[string]': 'string' }),
})

export type V3SiriLineRefDirectionRefsDictionary =
  typeof V3SiriLineRefDirectionRefsDictionarySchema.infer

export const V3SiriLineRefMappingsResponseSchema = type({
  'line_refs?': type({ '[string]': V3SiriLineRefDirectionRefsDictionarySchema }),
  'mapping_version?': 'string',
  'status?': V3StatusSchema,
})

export type V3SiriLineRefMappingsResponse = typeof V3SiriLineRefMappingsResponseSchema.infer

export const V3SiriLineRefsRequestSchema = type({
  'line_refs?': type(V3SiriLineRefSchema).array(),
  mapping_version: type('string').describe(
    'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
  ),
})

export type V3SiriLineRefsRequest = typeof V3SiriLineRefsRequestSchema.infer

export const V3SiriProductionTimetableSubscriptionRequestSchema = type({
  consumer_address: type('string').describe(
    'Siri Consumer Address - Baseline and Updates will be sent to this address',
  ),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Siri End Time of the Validity Period'),
  initial_termination_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Siri Initial Termination Time - Expiry of the subscription'),
  siri_format: type('0 | 1').describe("Siri Message Format 'xml' or 'json'"),
  siri_version: type('string')
    .and(/1.3|2.0/)
    .describe("Siri Message Version '1.3' or '2.0'"),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Siri Start Time of the Validity Period'),
  subscriber_ref: type('string').describe('Siri Subscriber Ref'),
  subscription_ref: type('string').describe('Siri Subscription Ref - Unique to a Subscriber Ref'),
  topics: type(V3SiriSubscriptionTopicSchema).array(),
})

export type V3SiriProductionTimetableSubscriptionRequest =
  typeof V3SiriProductionTimetableSubscriptionRequestSchema.infer

export const V3StopPointSchema = type({
  'stop_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type V3StopPoint = typeof V3StopPointSchema.infer

export const V3SiriReferenceDataMappingsResponseSchema = type({
  'line_refs?': type({ '[string]': V3SiriDirectionRefsDictionarySchema }).describe('SIRI LineRef'),
  'mapping_version?': 'string',
  'status?': V3StatusSchema,
  'stop_point_refs?': type({ '[string]': V3StopPointSchema }),
})

export type V3SiriReferenceDataMappingsResponse =
  typeof V3SiriReferenceDataMappingsResponseSchema.infer

export const V3SiriReferenceDataRequestSchema = type({
  'date_utc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Filter by the date and time of the request (ISO 8601 UTC format) (default = current date and time)',
  ),
  line_refs: type(V3SiriLineRefDirectionRefStopPointRefSchema).array(),
  mapping_version: type('string').describe(
    'DIVA mapping version generated by Chronos during a Parser or RealtimeBusConfig load',
  ),
  'stop_point_refs?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Siri StopPointRef'),
})

export type V3SiriReferenceDataRequest = typeof V3SiriReferenceDataRequestSchema.infer

export const V3StopAccessibilityWheelchairSchema = type({
  'accessible_ramp?': 'boolean',
  'low_ticket_counter?': type('boolean').describe(
    'Indicates if there is at least one low ticket counter at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
  ),
  'manouvering?': type('boolean').describe(
    'Indicates if there is a space for mobility device to board on or off a transport mode',
  ),
  'parking?': type('boolean').describe(
    'Indicates if there is at least one accessible parking spot at the stop that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
  ),
  'raised_platform?': type('boolean').describe(
    'Indicates if there is a raised platform to board a train',
  ),
  'raised_platform_shelther?': type('boolean').describe(
    'Indicates if there is shelter near the raised platform',
  ),
  'ramp?': type('boolean').describe('Indicates if there are ramps (&lt;1:14) at the stop/platform'),
  'secondary_path?': type('boolean').describe(
    'Indicates if there is a path beyond the stop which is accessible',
  ),
  'steep_ramp?': type('boolean').describe(
    'Indicates if there are ramps (&gt;1:14) at the stop/platform',
  ),
  'telephone?': type('boolean').describe(
    'Indicates if there is at least one accessible telephone at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
  ),
  'toilet?': type('boolean').describe(
    'Indicates if there is at least one accessible toilet at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
  ),
})

export type V3StopAccessibilityWheelchair = typeof V3StopAccessibilityWheelchairSchema.infer

export const V3StopAccessibilitySchema = type({
  'audio_customer_information?': type('boolean').describe(
    'Indicates if there is at least one audio customer information at the stop/platform',
  ),
  'escalator?': type('boolean').describe(
    'Indicates if there is at least one accessible escalator at the stop/platform that complies with the Disability Standards for Accessible Public Transport under the Disability Discrimination Act (1992)',
  ),
  'hearing_loop?': type('boolean').describe(
    'Indicates if there is a hearing loop facility at the stop/platform',
  ),
  'lift?': type('boolean').describe('Indicates if there is an elevator at the stop/platform'),
  'lighting?': type('boolean').describe('Indicates if there is lighting at the stop'),
  'platform_number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates the platform number for xivic information (Platform 0 indicates general stop facilities)',
  ),
  'stairs?': type('boolean').describe('Indicates if there are stairs available in the stop'),
  'stop_accessible?': type('boolean').describe('Indicates if the stop is accessible'),
  'tactile_ground_surface_indicator?': type('boolean').describe(
    'Indicates if there are tactile tiles (also known as tactile ground surface indicators, or TGSIs) at the stop',
  ),
  'waiting_room?': type('boolean').describe(
    'Indicates if there is a general waiting area at the stop',
  ),
  'wheelchair?': V3StopAccessibilityWheelchairSchema,
})

export type V3StopAccessibility = typeof V3StopAccessibilitySchema.infer

export const V3StopAmenityDetailsSchema = type({
  'car_parking?': type('string').describe('The number of free car parking spots at the stop'),
  'cctv?': type('boolean').describe(
    'Indicates if there are CCTV (i.e. closed circuit television) cameras at the stop',
  ),
  'taxi_rank?': type('boolean').describe('Indicates if there is a taxi rank at or near the stop'),
  'toilet?': type('boolean').describe('Indicates if there is a public toilet at or near the stop'),
})

export type V3StopAmenityDetails = typeof V3StopAmenityDetailsSchema.infer

export const V3StopBasicSchema = type({
  'stop_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stop_name?': 'string',
})

export type V3StopBasic = typeof V3StopBasicSchema.infer

export const V3StopGpsSchema = type({
  'latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
})

export type V3StopGps = typeof V3StopGpsSchema.infer

export const V3StopLocationSchema = type({ 'gps?': V3StopGpsSchema })

export type V3StopLocation = typeof V3StopLocationSchema.infer

export const V3StopStaffingSchema = type({
  'fri_am_from?': type('string').describe('Stop staffing hours'),
  'fri_am_to?': type('string').describe('Stop staffing hours'),
  'fri_pm_from?': type('string').describe('Stop staffing hours'),
  'fri_pm_to?': type('string').describe('Stop staffing hours'),
  'mon_am_from?': type('string').describe('Stop staffing hours'),
  'mon_am_to?': type('string').describe('Stop staffing hours'),
  'mon_pm_from?': type('string').describe('Stop staffing hours'),
  'mon_pm_to?': type('string').describe('Stop staffing hours'),
  'ph_additional_text?': type('string').describe('Stop staffing hours'),
  'ph_from?': type('string').describe('Stop staffing hours'),
  'ph_to?': type('string').describe('Stop staffing hours'),
  'sat_am_from?': type('string').describe('Stop staffing hours'),
  'sat_am_to?': type('string').describe('Stop staffing hours'),
  'sat_pm_from?': type('string').describe('Stop staffing hours'),
  'sat_pm_to?': type('string').describe('Stop staffing hours'),
  'sun_am_from?': type('string').describe('Stop staffing hours'),
  'sun_am_to?': type('string').describe('Stop staffing hours'),
  'sun_pm_from?': type('string').describe('Stop staffing hours'),
  'sun_pm_to?': type('string').describe('Stop staffing hours'),
  'thu_am_from?': type('string').describe('Stop staffing hours'),
  'thu_am_to?': type('string').describe('Stop staffing hours'),
  'thu_pm_from?': type('string').describe('Stop staffing hours'),
  'thu_pm_to?': type('string').describe('Stop staffing hours'),
  'tue_am_from?': type('string').describe('Stop staffing hours'),
  'tue_am_to?': type('string').describe('Stop staffing hours'),
  'tue_pm_from?': type('string').describe('Stop staffing hours'),
  'tue_pm_to?': type('string').describe('Stop staffing hours'),
  'wed_am_from?': type('string').describe('Stop staffing hours'),
  'wed_am_to?': type('string').describe('Stop staffing hours'),
  'wed_pm_To?': type('string').describe('Stop staffing hours'),
  'wed_pm_from?': type('string').describe('Stop staffing hours'),
})

export type V3StopStaffing = typeof V3StopStaffingSchema.infer

export const V3StopDetailsSchema = type({
  'disruption_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Disruption information identifier(s)'),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'routes?': type(V2ObjectSchema).array().describe('Routes travelling through the stop'),
  'station_description?': type('string').describe(
    'The definition applicable to the station_type; returns null for V/Line train',
  ),
  'station_type?': type('string').describe(
    'Type of metropolitan train station (i.e. "Premium", "Host" or "Unstaffed" station); returns null for V/Line train',
  ),
  'stop_accessibility?': V3StopAccessibilitySchema,
  'stop_amenities?': V3StopAmenityDetailsSchema,
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_location?': V3StopLocationSchema,
  'stop_name?': type('string').describe('Name of stop'),
  'stop_staffing?': V3StopStaffingSchema,
})

export type V3StopDetails = typeof V3StopDetailsSchema.infer

export const V3StopGeosearchSchema = type({
  'disruption_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Disruption information identifier(s)'),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'routes?': type(V2ObjectSchema).array().describe('List of routes travelling through the stop'),
  'stop_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Distance of stop from input location (in metres); returns 0 if no location is input',
    ),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'stop_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
  'stop_name?': type('string').describe('Name of stop'),
  'stop_sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
  ),
  'stop_suburb?': type('string').describe('suburb of stop'),
})

export type V3StopGeosearch = typeof V3StopGeosearchSchema.infer

export const V3StopTicketSchema = type({
  'is_free_fare_zone?': type('boolean').describe(
    'Indicates whether the stop is inside the free fare zone',
  ),
  'ticket_checks?': 'boolean',
  'ticket_machine?': 'boolean',
  'ticket_type?': type('string').describe(
    'Indicates the ticket type for the stop (myki, paper or both)',
  ),
  'ticket_zones?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'vline_reservation?': 'boolean',
  'zone?': type('string').describe('Description of the zone'),
})

export type V3StopTicket = typeof V3StopTicketSchema.infer

export const V3StopOnRouteSchema = type({
  'disruption_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Disruption information identifier(s)'),
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'stop_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
  'stop_name?': type('string').describe('Name of stop'),
  'stop_sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
  ),
  'stop_suburb?': type('string').describe('suburb of stop'),
  'stop_ticket?': V3StopTicketSchema,
})

export type V3StopOnRoute = typeof V3StopOnRouteSchema.infer

export const V3StopResponseSchema = type({
  'disruptions?': type({ '[string]': V3DisruptionSchema }).describe(
    'Disruption information applicable to relevant routes or stops',
  ),
  'status?': V3StatusSchema,
  'stop?': V3StopDetailsSchema,
})

export type V3StopResponse = typeof V3StopResponseSchema.infer

export const V3StoppingPatternStopSchema = type({
  'route_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transport mode identifier',
  ),
  'stop_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Distance of stop from input location (in metres); returns 0 if no location is input',
    ),
  'stop_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Stop identifier',
  ),
  'stop_landmark?': type('string').describe('Landmark in proximity of stop'),
  'stop_latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of latitude at stop'),
  'stop_longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Geographic coordinate of longitude at stop'),
  'stop_name?': type('string').describe('Name of stop'),
  'stop_sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sequence of the stop on the route/run; return 0 when route_id or run_id not specified. Order ascendingly by this field (when non zero) to get physical order (earliest first) of stops on the route_id/run_id.',
  ),
  'stop_suburb?': type('string').describe('suburb of stop'),
  'stop_ticket?': V3StopTicketSchema,
})

export type V3StoppingPatternStop = typeof V3StoppingPatternStopSchema.infer

export const V3StoppingPatternSchema = type({
  'departures?': type(V3PatternDepartureSchema)
    .array()
    .describe('Timetabled and real-time service departures'),
  'directions?': type({ '[string]': V3DirectionSchema }).describe('Directions of travel of route'),
  'disruptions?': type(V3DisruptionSchema)
    .array()
    .describe('Disruption information applicable to relevant routes or stops'),
  'routes?': type({ '[string]': V2ObjectSchema }).describe(
    'Train lines, tram routes, bus routes, regional coach routes, Night Bus routes',
  ),
  'runs?': type({ '[string]': V3RunSchema }).describe('Individual trips/services of a route'),
  'status?': V3StatusSchema,
  'stops?': type({ '[string]': V3StoppingPatternStopSchema }).describe(
    'A train station, tram stop, bus stop, regional coach stop or Night Bus stop',
  ),
})

export type V3StoppingPattern = typeof V3StoppingPatternSchema.infer

export const V3StopsByDistanceResponseSchema = type({
  'disruptions?': type({ '[string]': V3DisruptionSchema }).describe(
    'Disruption information applicable to relevant routes or stops',
  ),
  'status?': V3StatusSchema,
  'stops?': type(V3StopGeosearchSchema)
    .array()
    .describe('Train stations, tram stops, bus stops, regional coach stops or Night Bus stops'),
})

export type V3StopsByDistanceResponse = typeof V3StopsByDistanceResponseSchema.infer

export const V3StopsOnRouteResponseSchema = type({
  'disruptions?': type({ '[string]': V3DisruptionSchema }).describe(
    'Disruption information applicable to relevant routes or stops',
  ),
  'geopath?': type(V2ObjectSchema).array().describe('GeoPath for the route'),
  'status?': V3StatusSchema,
  'stops?': type(V3StopOnRouteSchema)
    .array()
    .describe('Train stations, tram stops, bus stops, regional coach stops or Night Bus stops'),
})

export type V3StopsOnRouteResponse = typeof V3StopsOnRouteResponseSchema.infer

export const getV3DeparturesRouteTypeRouteTypeStopStopIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'platform_numbers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'direction_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'gtfs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_cancelled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'look_backwards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3DeparturesResponseSchema['~standard'] },
})

export const getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'direction_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'gtfs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_cancelled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'look_backwards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3DeparturesResponseSchema['~standard'] },
})

export const getV3DirectionsRouteRouteIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': V3DirectionsResponseSchema['~standard'] },
})

export const getV3DirectionsDirectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      direction_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': V3DirectionsResponseSchema['~standard'] },
})

export const getV3DirectionsDirectionIdRouteTypeRouteTypeHandler = defineHandler({
  param: {
    '~standard': type({
      direction_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': V3DirectionsResponseSchema['~standard'] },
})

export const getV3DisruptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'disruption_modes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .pipe(type.enumerated(1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100)),
        ).array(),
      ),
      'disruption_status?': "'current' | 'planned'",
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3DisruptionsResponseSchema['~standard'] },
})

export const getV3DisruptionsModesHandler = defineHandler({
  query: {
    '~standard': type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': V3DisruptionModesResponseSchema['~standard'] },
})

export const getV3DisruptionsRouteRouteIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'disruption_status?': "'current' | 'planned'",
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3DisruptionsResponseSchema['~standard'] },
})

export const getV3DisruptionsRouteRouteIdStopStopIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'disruption_status?': "'current' | 'planned'",
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3DisruptionsResponseSchema['~standard'] },
})

export const getV3DisruptionsStopStopIdHandler = defineHandler({
  param: {
    '~standard': type({
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'disruption_status?': "'current' | 'planned'",
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3DisruptionsResponseSchema['~standard'] },
})

export const getV3DisruptionsDisruptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      disruption_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': V3DisruptionResponseSchema['~standard'] },
})

export const getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneHandler = defineHandler({
  param: {
    '~standard': type({
      minZone: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      maxZone: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'journey_touch_on_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'journey_touch_off_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_journey_in_free_tram_zone?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'travelled_route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3FareEstimateResponseSchema['~standard'] },
})

export const getV3OutletsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3OutletResponseSchema['~standard'] },
})

export const getV3OutletsLocationLatitudeLongitudeHandler = defineHandler({
  param: {
    '~standard': type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_distance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3OutletGeolocationResponseSchema['~standard'] },
})

export const getV3PatternRunRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: {
    '~standard': type({
      run_ref: 'string',
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
      ),
      'stop_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'include_skipped_stops?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3StoppingPatternSchema['~standard'] },
})

export const getV3RouteTypesHandler = defineHandler({
  query: {
    '~standard': type({ 'token?': 'string', 'devid?': 'string', 'signature?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': V3RouteTypesResponseSchema['~standard'] },
})

export const getV3RoutesHandler = defineHandler({
  query: {
    '~standard': type({
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'route_name?': 'string',
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3RouteResponseSchema['~standard'] },
})

export const getV3RoutesRouteIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'geopath_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3RouteResponseSchema['~standard'] },
})

export const getV3RunsRouteRouteIdHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3RunsResponseSchema['~standard'] },
})

export const getV3RunsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3RunsResponseSchema['~standard'] },
})

export const getV3RunsRunRefHandler = defineHandler({
  param: { '~standard': type({ run_ref: 'string' })['~standard'] },
  query: {
    '~standard': type({
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3RunsResponseSchema['~standard'] },
})

export const getV3RunsRunRefRouteTypeRouteTypeHandler = defineHandler({
  param: {
    '~standard': type({
      run_ref: 'string',
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3RunResponseSchema['~standard'] },
})

export const getV3SearchSearchTermHandler = defineHandler({
  param: { '~standard': type({ search_term: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'latitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'longitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'max_distance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'include_addresses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_outlets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'match_stop_by_suburb?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'match_route_by_suburb?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'match_stop_by_gtfs_stop_id?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3SearchResultSchema['~standard'] },
})

export const getV3StopsLocationLatitudeLongitudeHandler = defineHandler({
  param: {
    '~standard': type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_distance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'stop_disruptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3StopsByDistanceResponseSchema['~standard'] },
})

export const getV3StopsRouteRouteIdRouteTypeRouteTypeHandler = defineHandler({
  param: {
    '~standard': type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'direction_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'stop_disruptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'geopath_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3StopsOnRouteResponseSchema['~standard'] },
})

export const getV3StopsStopIdRouteTypeRouteTypeHandler = defineHandler({
  param: {
    '~standard': type({
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'stop_location?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_amenities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_accessibility?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_contact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_ticket?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gtfs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_staffing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_disruptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': 'string',
      'devid?': 'string',
      'signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': V3StopResponseSchema['~standard'] },
})
