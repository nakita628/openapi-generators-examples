import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SnappedWaypointSchema = Schema.Struct({
  lat: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Latitude of location.',
      jsonSchemaExamples: [51.512665],
    }),
  ),
  lon: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Longitude of location.',
      jsonSchemaExamples: [-0.092869],
    }),
  ),
}).annotate({
  description:
    'Access point to the (road)network. It is only available if `return_snapped_waypoints` is true (be default it is false).',
})

export type SnappedWaypoint = Schema.Schema.Type<typeof SnappedWaypointSchema>

export const ResponseAddressSchema = Schema.Struct({
  lat: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Latitude of location.',
      jsonSchemaExamples: [51.512665],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the id of the location.',
      jsonSchemaExamples: ['550e8400-e29b-11d4-a716-446655440000'],
    }),
  ),
  lon: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Longitude of location.',
      jsonSchemaExamples: [-0.092869],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of location.',
      jsonSchemaExamples: ['Queens Victoria Street 70, Second Floor, Flat 245'],
    }),
  ),
  snapped_waypoint: Schema.optionalKey(SnappedWaypointSchema),
  street_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
      jsonSchemaExamples: ['Queens Victoria Street 70'],
    }),
  ),
}).annotate({ description: 'Address of activity' })

export type ResponseAddress = Schema.Schema.Type<typeof ResponseAddressSchema>

export const ActivitySchema = Schema.Struct({
  address: Schema.optionalKey(ResponseAddressSchema),
  arr_date_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Arrival date time with offset like this 1970-01-01T01:00+01:00. If you do not use time-dependent optimization, this is `null`.',
    }),
  ),
  arr_time: Schema.optionalKey(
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
      .annotate({
        description:
          'Arrival time at this activity in seconds. If type is `start`, this is not available (since it makes no sense to have `arr_time` at start). However, `end_time` is available and actually means \\"departure time\\" at start location. It is important to note that `arr_time` does not necessarily mean \\"start of underlying activity\\", it solely means arrival time at activity location. If this activity has no time windows and if there are no further preparation times, `arr_time` is equal to activity start time.',
      }),
  ),
  distance: Schema.optionalKey(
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
      .annotate({ description: 'cumulated distance from start to this activity in m' }),
  ),
  driving_time: Schema.optionalKey(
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
      .annotate({
        description: 'cumulated driving time from start to this driver activity in seconds',
      }),
  ),
  end_date_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'End date time with offset like this 1970-01-01T01:00+01:00. If you do not use time-dependent optimization, this is `null`.',
    }),
  ),
  end_time: Schema.optionalKey(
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
      .annotate({
        description:
          'End time of and thus departure time at this activity. If type is `end`, this is not available (since it makes no sense to have an `end_time` at end) `end_time` at each activity is equal to the departure time at the activity location.',
      }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id referring to the underlying service or shipment, i.e. the shipment or service this activity belongs to',
    }),
  ),
  load_after: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'dimension value' }),
    ).annotate({ description: 'Array with size/capacity dimensions after this activity' }),
  ),
  load_before: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'dimension value' }),
    ).annotate({ description: 'Array with size/capacity dimensions before this activity' }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id that refers to address' }),
  ),
  preparation_time: Schema.optionalKey(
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
      .annotate({ description: 'preparation time at this activity in seconds' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'start',
      'end',
      'service',
      'pickupShipment',
      'deliverShipment',
      'pickup',
      'delivery',
      'break',
    ]).annotate({ description: 'type of activity' }),
  ),
  waiting_time: Schema.optionalKey(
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
      .annotate({
        description:
          'Waiting time at this activity in seconds. A waiting time can occur if the activity has at least one time window. If `arr_time` < `time_window.earliest` a waiting time of `time_window_earliest` - `arr_time` occurs.',
      }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const AddressSchema = Schema.Struct({
  curbside: Schema.Literals(['right', 'left', 'any'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
    .annotate({
      description:
        'Optional parameter. Specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. Only supported for motor vehicles and OpenStreetMap.',
      jsonSchemaExamples: [
        'If you would like to arrive at this address without having to cross the street use `curbside=right/left` for countries with right/left-hand driving. Using `curbside=any` is the same as not specifying this parameter at all.',
      ],
    }),
  lat: Schema.Number.annotate({
    description: 'Latitude of location.',
    jsonSchemaExamples: [51.512665],
  }),
  location_id: Schema.String.annotate({
    description: 'Specifies the id of the location.',
    jsonSchemaExamples: ['550e8400-e29b-11d4-a716-446655440000'],
  }),
  lon: Schema.Number.annotate({
    description: 'Longitude of location.',
    jsonSchemaExamples: [-0.092869],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of location.',
      jsonSchemaExamples: ['Queens Victoria Street 70, Second Floor, Flat 245'],
    }),
  ),
  street_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
      jsonSchemaExamples: ['Queens Victoria Street 70'],
    }),
  ),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AlgorithmSchema = Schema.Struct({
  objective: Schema.optionalKey(Schema.Literals(['transport_time', 'completion_time'])),
  problem_type: Schema.optionalKey(Schema.Literals(['min', 'min-max'])),
}).annotate({ description: 'Use `objectives` instead.', jsonSchemaDeprecated: true })

export type Algorithm = Schema.Schema.Type<typeof AlgorithmSchema>

export const ErrorMessageSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Details',
      jsonSchemaExamples: ['class java.lang.IllegalArgumentException'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'error message',
      jsonSchemaExamples: [
        'unsupported json property [vehiles]. allowed properties: [vehicles, vehicle_types, services, shipments, relations, algorithm, objectives, cost_matrices, configuration]',
      ],
    }),
  ),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const BadRequestSchema = Schema.Struct({
  hints: Schema.optionalKey(
    Schema.Array(ErrorMessageSchema).annotate({ description: 'Optional error information.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short error message',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('finished'))).annotate({
    description: 'status',
    jsonSchemaExamples: ['finished'],
  }),
})

export type BadRequest = Schema.Schema.Type<typeof BadRequestSchema>

export const ClusterSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of customer ids assigned to this specific cluster',
      jsonSchemaExamples: [['GraphHopper GmbH']],
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cluster size', jsonSchemaExamples: [40] }),
  ),
})

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const ClusterConfigurationClusteringSchema = Schema.Struct({
  max_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Specifies max. quantity in a cluster',
      jsonSchemaExamples: [50],
    }),
  ),
  min_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Specifies min. quantity in a cluster',
      jsonSchemaExamples: [30],
    }),
  ),
  num_clusters: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Specifies the number of clusters',
      jsonSchemaExamples: [10],
    }),
  ),
})

export type ClusterConfigurationClustering = Schema.Schema.Type<
  typeof ClusterConfigurationClusteringSchema
>

export const ClusterConfigurationRoutingSchema = Schema.Struct({
  cost_per_meter: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cost per meter (travel distance)',
      jsonSchemaExamples: [0],
    }),
  ),
  cost_per_second: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Cost per second (travel time)',
      jsonSchemaExamples: [1],
    }),
  ),
  profile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The routing profile for which the travel times and distances should be calculated. Other profiles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap)',
      jsonSchemaExamples: ['car'],
    }),
  ),
})

export type ClusterConfigurationRouting = Schema.Schema.Type<
  typeof ClusterConfigurationRoutingSchema
>

export const ClusterConfigurationSchema = Schema.Struct({
  clustering: Schema.optionalKey(ClusterConfigurationClusteringSchema),
  response_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('json'))).annotate({
    description: 'Specifies the response format. You can either choose `geojson` or `json`.',
    jsonSchemaExamples: ['json'],
  }),
  routing: Schema.optionalKey(ClusterConfigurationRoutingSchema),
})

export type ClusterConfiguration = Schema.Schema.Type<typeof ClusterConfigurationSchema>

export const ClusterCustomerAddressSchema = Schema.Struct({
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude', jsonSchemaExamples: [48.118434] }),
  ),
  lon: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude', jsonSchemaExamples: [11.53941] }),
  ),
  street_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
      jsonSchemaExamples: ['Lindenschmitstraße 52'],
    }),
  ),
})

export type ClusterCustomerAddress = Schema.Schema.Type<typeof ClusterCustomerAddressSchema>

export const ClusterCustomerSchema = Schema.Struct({
  address: Schema.optionalKey(ClusterCustomerAddressSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'id of customer',
      jsonSchemaExamples: ['GraphHopper GmbH'],
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'demand of customer', jsonSchemaExamples: [10] }),
  ),
})

export type ClusterCustomer = Schema.Schema.Type<typeof ClusterCustomerSchema>

export const ClusterRequestSchema = Schema.Struct({
  configuration: Schema.optionalKey(ClusterConfigurationSchema),
  customers: Schema.optionalKey(Schema.Array(ClusterCustomerSchema)),
})

export type ClusterRequest = Schema.Schema.Type<typeof ClusterRequestSchema>

export const ClusterResponseSchema = Schema.Struct({
  clusters: Schema.optionalKey(Schema.Array(ClusterSchema)),
  copyrights: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['GraphHopper', 'OpenStreetMap contributors']],
    }),
  ),
  processing_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4900] })),
  status: Schema.optionalKey(
    Schema.Literals(['waiting_in_queue', 'processing', 'finished']).annotate({
      description: 'Indicates the current status of the job',
      jsonSchemaExamples: ['finished'],
    }),
  ),
  waiting_time_in_queue: Schema.optionalKey(Schema.Number),
})

export type ClusterResponse = Schema.Schema.Type<typeof ClusterResponseSchema>

export const RoutingSchema = Schema.Struct({
  calc_points: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'It lets you specify whether the API should provide you with route geometries for vehicle routes or not. Thus, you do not need to do extra routing to get the polyline for each route.',
  }),
  consider_traffic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'indicates whether historical traffic information should be considered' },
  ),
  curbside_strictness: Schema.Literals(['ignore', 'soft', 'strict'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('soft')))
    .annotate({
      description:
        'In some cases curbside constraints cannot be fulfilled. For example in one-way streets you cannot arrive at a building that is on the left side of the street such that the building is to the right of you (unless you drove the one-way street the wrong/illegal way). You can set the `curbside_strictness` to `soft` to ignore the curbside constraint in such cases or set it to `strict` to get an error response instead. You can also set it to `ignore` to ignore all curbside constraints (this is useful to compare the results with and without constraints without modifying every single address).',
    }),
  fail_fast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'indicates whether matrix calculation should fail fast when points cannot be connected',
  }),
  network_data_provider: Schema.Literals(['openstreetmap', 'tomtom'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('openstreetmap')))
    .annotate({
      description:
        'specifies the data provider, read more about it [here](#section/Map-Data-and-Routing-Profiles).',
    }),
  return_snapped_waypoints: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether a solution includes snapped waypoints. In contrary to the address coordinate a snapped waypoint is the access point to the (road) network.',
  }),
  snap_preventions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['motorway', 'trunk', 'bridge', 'ford', 'tunnel', 'ferry']),
    ).annotate({
      description:
        'Prevents snapping locations to road links of specified road types, e.g. to motorway.',
      jsonSchemaExamples: [['motorway', 'trunk', 'bridge', 'tunnel', 'ferry']],
    }),
  ),
}).annotate({ description: 'This contains all routing specific configurations.' })

export type Routing = Schema.Schema.Type<typeof RoutingSchema>

export const ConfigurationSchema = Schema.Struct({
  routing: Schema.optionalKey(RoutingSchema),
}).annotate({
  description:
    'Specifies general configurations that are taken into account when solving the vehicle routing problem.',
})

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const CostMatrixSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      distances: Schema.optionalKey(
        Schema.Array(Schema.Array(Schema.Number)).check(Schema.isMinLength(1)),
      ),
      info: Schema.optionalKey(
        Schema.Struct({
          copyrights: Schema.optionalKey(Schema.Array(Schema.String)),
          took: Schema.optionalKey(Schema.Number),
        }).annotate({ description: 'Additional information for your request' }),
      ),
      times: Schema.optionalKey(
        Schema.Array(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        ).check(Schema.isMinLength(1)),
      ),
    }).annotate({ description: 'JSON data of matrix response' }),
  ),
  location_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  profile: Schema.optionalKey(
    Schema.String.annotate({ description: 'vehicle profile or empty if catch all fallback' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['default', 'google']).annotate({
      description: 'type of cost matrix, currently default or google are supported',
    }),
  ),
})

export type CostMatrix = Schema.Schema.Type<typeof CostMatrixSchema>

export const DetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Reason code\n\nCode   |  Reason\n:------|:---------\n1 | cannot serve required skill\n2 | cannot be visited within time window\n3 | does not fit into any vehicle due to capacity\n4 | cannot be assigned due to max distance constraint of vehicles\n21 | could not be assigned due to relation constraint\n22 | could not be assigned due to allowed vehicle constraint\n23 | could not be assigned due to max-time-in-vehicle constraint\n24 | driver does not need a break\n25 | could not be assigned due to disallowed vehicle constraint\n26 | could not be assigned due to max drive time constraint\n27 | could not be assigned due to max job constraint\n28 | could not be assigned due to max activity constraint\n50 | underlying location cannot be accessed over road network by at least one vehicle\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of unassigned service/shipment' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable reason as listed above' }),
  ),
})

export type Detail = Schema.Schema.Type<typeof DetailSchema>

export const DriveTimeBreakSchema = Schema.Struct({
  duration: Schema.Union([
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
    .annotate({
      description: 'Specifies the duration of the break in seconds.',
      jsonSchemaExamples: [2700],
    }),
  initial_driving_time: Schema.optionalKey(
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
      .annotate({
        description:
          'Specifies the initial (current) driving time of a driver to allow dynamic adaptations in seconds.',
        jsonSchemaExamples: [3600],
      }),
  ),
  max_driving_time: Schema.Union([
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
    .annotate({
      description: 'Specifies the max driving time (in a row) without break in seconds.',
      jsonSchemaExamples: [14400],
    }),
  possible_split: Schema.optionalKey(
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
    ).annotate({
      description:
        'Array specifying how a break duration (in seconds) can be split into several smaller breaks',
      jsonSchemaExamples: [[900, 1800]],
    }),
  ),
})

export type DriveTimeBreak = Schema.Schema.Type<typeof DriveTimeBreakSchema>

export const EncodedLineStringSchema = Schema.String.annotate({
  description:
    "A polyline-encoded list of positions. You'll need to decode this string in client code. We provide open source code in [Java](https://github.com/graphhopper/graphhopper/blob/e649aaed8d3f4378bf2d8889bbbc2318261eabb2/web-api/src/main/java/com/graphhopper/http/WebHelper.java#L54) and [JavaScript](https://github.com/graphhopper/directions-api-js-client/blob/cf43d1a5bc93a3e8007a44fcfc551117e4fa49bc/src/GHUtil.js#L27).",
})

export type EncodedLineString = Schema.Schema.Type<typeof EncodedLineStringSchema>

export const GHErrorSchema = Schema.Struct({
  hints: Schema.optionalKey(
    Schema.Array(Schema.Struct({ message: Schema.optionalKey(Schema.String) })).annotate({
      description: 'Optional error information.',
    }),
  ),
  message: Schema.optionalKey(Schema.String),
})

export type GHError = Schema.Schema.Type<typeof GHErrorSchema>

export const GeocodingPointSchema = Schema.Struct({
  lat: Schema.optionalKey(Schema.Number.annotate({ description: 'Latitude' })),
  lng: Schema.optionalKey(Schema.Number.annotate({ description: 'Longitude' })),
})

export type GeocodingPoint = Schema.Schema.Type<typeof GeocodingPointSchema>

export const GeocodingLocationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'The city of the address' })),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the address' }),
  ),
  housenumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The housenumber of the address' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the entity. Can be a boundary, POI, address, etc',
    }),
  ),
  osm_id: Schema.optionalKey(Schema.String.annotate({ description: 'The OSM ID of the entity' })),
  osm_key: Schema.optionalKey(Schema.String.annotate({ description: 'The OSM key of the entity' })),
  osm_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'N = node, R = relation, W = way' }),
  ),
  point: Schema.optionalKey(GeocodingPointSchema),
  postcode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postcode of the address' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'The state of the address' })),
  street: Schema.optionalKey(Schema.String.annotate({ description: 'The street of the address' })),
})

export type GeocodingLocation = Schema.Schema.Type<typeof GeocodingLocationSchema>

export const GeocodingResponseSchema = Schema.Struct({
  hits: Schema.optionalKey(Schema.Array(GeocodingLocationSchema)),
  took: Schema.optionalKey(Schema.Number.annotate({ description: 'in ms' })),
}).annotate({
  jsonSchemaExamples: [
    {
      hits: [
        {
          city: 'Berlin',
          country: 'Deutschland',
          name: 'Berlin',
          osm_id: 240109189,
          osm_key: 'place',
          osm_type: 'N',
          osm_value: 'city',
          point: { lat: 52.5170365, lng: 13.3888599 },
          postcode: '10117',
        },
        {
          country: 'Deutschland',
          extent: [13.088345, 52.6755087, 13.7611609, 52.33826],
          name: 'Berlin',
          osm_id: 62422,
          osm_key: 'place',
          osm_type: 'R',
          osm_value: 'city',
          point: { lat: 52.5198535, lng: 13.4385964 },
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          extent: [13.3906703, 52.5200704, 13.3948873, 52.5175007],
          name: 'Humboldt-Universität zu Berlin',
          osm_id: 120456814,
          osm_key: 'amenity',
          osm_type: 'W',
          osm_value: 'university',
          point: { lat: 52.51875685, lng: 13.393560493637775 },
          postcode: '10117',
          street: 'Dorotheenstraße',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          extent: [13.3924346, 52.5191829, 13.3948768, 52.517526],
          housenumber: '6',
          name: 'Humboldt-Universität zu Berlin',
          osm_id: 6647,
          osm_key: 'building',
          osm_type: 'R',
          osm_value: 'yes',
          point: { lat: 52.51840935, lng: 13.392908021752554 },
          postcode: '10117',
          street: 'Unter den Linden',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          extent: [13.2364563, 52.5161915, 13.2433375, 52.5129557],
          housenumber: '3',
          name: 'Olympiastadion Berlin',
          osm_id: 38862723,
          osm_key: 'leisure',
          osm_type: 'W',
          osm_value: 'stadium',
          point: { lat: 52.5147077, lng: 13.239776301622072 },
          postcode: '14053',
          street: 'Olympischer Platz',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          extent: [13.3739245, 52.528547, 13.3818019, 52.5229778],
          name: 'Charité Universitätsmedizin Berlin',
          osm_id: 583306346,
          osm_key: 'amenity',
          osm_type: 'W',
          osm_value: 'hospital',
          point: { lat: 52.52585125, lng: 13.377739577932736 },
          postcode: '10117',
          street: 'Hufelandweg',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          extent: [13.3906159, 52.5190301, 13.3923847, 52.5174089],
          housenumber: '8',
          name: 'Staatsbibliothek zu Berlin',
          osm_id: 180594,
          osm_key: 'amenity',
          osm_type: 'R',
          osm_value: 'library',
          point: { lat: 52.5182233, lng: 13.391516532100738 },
          postcode: '10117',
          street: 'Unter den Linden',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          name: 'Berlin Hauptbahnhof',
          osm_id: 3856100103,
          osm_key: 'railway',
          osm_type: 'N',
          osm_value: 'station',
          point: { lat: 52.5249451, lng: 13.3696614 },
          postcode: '10557',
          street: 'Washingtonplatz',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          name: 'Schlacht um Berlin',
          osm_id: 1078631331,
          osm_key: 'historic',
          osm_type: 'N',
          osm_value: 'battlefield',
          point: { lat: 52.5127537, lng: 13.3814231 },
          postcode: '10117',
          street: 'Gertrud-Kolmar-Straße',
        },
        {
          city: 'Berlin',
          country: 'Deutschland',
          extent: [13.3807495, 52.5083344, 13.3822459, 52.5074359],
          housenumber: '5',
          name: 'Abgeordnetenhaus von Berlin',
          osm_id: 1154556,
          osm_key: 'office',
          osm_type: 'R',
          osm_value: 'government',
          point: { lat: 52.50786655, lng: 13.381504320489928 },
          postcode: '10117',
          street: 'Niederkirchnerstraße',
        },
      ],
      took: 37,
    },
  ],
})

export type GeocodingResponse = Schema.Schema.Type<typeof GeocodingResponseSchema>

export const GroupRelationSchema = Schema.Struct({
  groups: Schema.Array(
    Schema.String.annotate({ description: 'group of services or shipments' }),
  ).annotate({
    description: 'An array of groups that should be related',
    jsonSchemaExamples: [['group-A', 'group-B']],
  }),
  type: Schema.String.annotate({
    description:
      'Specifies the type of relation. It must be either of type `in_sequence` or `in_direct_sequence`.\n',
    jsonSchemaExamples: ['in_direct_sequence'],
  }),
})

export type GroupRelation = Schema.Schema.Type<typeof GroupRelationSchema>

export const InfoResponseSchema = Schema.Struct({
  bbox: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The bounding box of the geographical area covered by this GraphHopper instance. Format: `"minLon,minLat,maxLon,maxLat"\n',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The supported features, such as elevation, per vehicle profile.\n',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the GraphHopper server that provided this response. This is not related to the API version.\n',
    }),
  ),
}).annotate({
  description: 'Information about the server and the geographical area that it covers.',
  jsonSchemaExamples: [
    {
      bbox: [13.072624, 52.333508, 13.763972, 52.679616],
      build_date: '2014-02-21T16:52',
      features: { car: { elevation: false }, foot: { elevation: true } },
      version: '0.4',
    },
  ],
})

export type InfoResponse = Schema.Schema.Type<typeof InfoResponseSchema>

export const InternalErrorMessageSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({ jsonSchemaExamples: [500] }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Details',
      jsonSchemaExamples: ['There has been an internal server error.'],
    }),
  ),
})

export type InternalErrorMessage = Schema.Schema.Type<typeof InternalErrorMessageSchema>

export const PolygonSchema = Schema.Struct({
  coordinates: Schema.optionalKey(Schema.Array(Schema.Array(Schema.Array(Schema.Number)))),
  type: Schema.optionalKey(Schema.String),
})

export type Polygon = Schema.Schema.Type<typeof PolygonSchema>

export const IsochroneResponsePolygonSchema = Schema.Struct({
  geometry: Schema.optionalKey(PolygonSchema),
  properties: Schema.optionalKey(
    Schema.Struct({ bucket: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A found path' })

export type IsochroneResponsePolygon = Schema.Schema.Type<typeof IsochroneResponsePolygonSchema>

export const IsochroneResponseSchema = Schema.Struct({
  copyrights: Schema.optionalKey(Schema.Array(Schema.String)),
  polygons: Schema.optionalKey(
    Schema.Array(IsochroneResponsePolygonSchema).annotate({
      description:
        'The list of polygons in GeoJson format. It can be used e.g. in the Leaflet framework:\n\n```\nL.geoJson(json.polygons).addTo(map)\n```\n\nThe number of polygon is identical to the specified buckets in the query. Every polygon contains the bucket number in the properties section of the GeoJson.\n',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      polygons: [
        {
          geometry: {
            coordinates: [
              [13.351851, 52.51345],
              [13.350402, 52.516949],
              [13.352598, 52.522252],
              [13.351851, 52.51345],
            ],
            type: 'Polygon',
          },
          properties: { bucket: 0 },
          type: 'Feature',
        },
      ],
    },
  ],
})

export type IsochroneResponse = Schema.Schema.Type<typeof IsochroneResponseSchema>

export const JobIdSchema = Schema.Struct({
  job_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'UUID. Unique id for your job/request with which you can fetch your solution',
      jsonSchemaExamples: ['44886560-b584-4da5-b245-768151dacd8f'],
    }),
  ),
})

export type JobId = Schema.Schema.Type<typeof JobIdSchema>

export const JobRelationSchema = Schema.Struct({
  ids: Schema.Array(Schema.String).annotate({
    description:
      'Specifies an array of shipment and/or service ids that are in relation. If you deal with services then you need to use the id of your services in ids. To also consider sequences of the pickups and deliveries of your shipments, you need to use a special ID, i.e. use your shipment id plus the keyword `_pickup` or `_delivery`. If you want to place a service or shipment activity at the beginning of your route, use the special ID `start`. In turn, use `end` to place it at the end of the route.',
    jsonSchemaExamples: [['pickup-1', 'pickup-2']],
  }),
  type: Schema.String.annotate({
    description:
      'Specifies the type of relation. It must be either of type `in_same_route`, `in_sequence` or `in_direct_sequence`.\n\n`in_same_route`: As the name suggest, it enforces the specified services or shipments to be in the same route. It can be specified as follows:\n\n```json\n{\n   "type": "in_same_route",\n   "ids": ["serv_i_id","serv_j_id"]\n}\n```\n\nThis enforces service i to be in the same route as service j no matter which vehicle will be employed. If a specific vehicle (driver) is required to conduct this, just add a `vehicle_id` like this:\n\n```\n{\n   "type": "in_same_route",\n   "ids": ["serv_i_id","serv_j_id"],\n   "vehicle_id": "vehicle1"\n}\n```\n\nThis not only enforce service i and j to be in the same route, but also makes sure that both services are in the route of `vehicle1`.\n\n*Tip*: This way initial loads and vehicle routes can be modelled. For example, if your vehicles are already on the road and new orders come in, then vehicles can still be rescheduled subject to the orders that have already been assigned to these vehicles.\n\n\n\n`in_sequence`: This relation type enforces n jobs to be in sequence. It can be specified as\n\n```json\n{\n   "type": "in_sequence",\n   "ids": ["serv_i_id","serv_j_id"]\n}\n```\n\nwhich means that service j need to be in the same route as service i AND it needs to occur somewhere after service i. As described above if a specific vehicle needs to conduct this, just add `vehicle_id`.\n\n\n`in_direct_sequence`: This enforces n services or shipments to be in direct sequence. It can be specified as\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["serv_i_id","serv_j_id","serv_k_id"]\n}\n```\n\nyielding service j to occur directly after service i, and service k to occur directly after service j i.e. in strong order. Again, a vehicle can be assigned a priority by adding a `vehicle_id` to the relation.\n\n\n*Special IDs*:\nIf you look at the previous example and you want service i to be the first in the route, use the special ID `start` as follows:\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["start","serv_i_id","serv_j_id","serv_k_id"]\n}\n```\n\nLatter enforces the direct sequence of i, j and k at the beginning of the route. If this sequence should be bound to the end of the route, use the special ID `end` like this:\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["serv_i_id","service_j_id","serv_k_id","end"]\n}\n```\n\nIf you deal with services then you need to use the \'id\' of your services in the field \'ids\'. To also consider sequences of the pickups and deliveries of your shipments, you need to use a special ID, i.e. use the shipment id plus the keyword `_pickup` or `_delivery`. For example, to ensure that the pickup and delivery of the shipment with the id \'my_shipment\' are direct neighbors, you need the following specification:\n\n```\n{\n   "type": "in_direct_sequence",\n   "ids": ["my_ship_pickup","my_ship_delivery"]\n}\n```\n\n',
    jsonSchemaExamples: ['in_direct_sequence'],
  }),
  vehicle_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of pre-assigned vehicle, i.e. the vehicle id that is determined to conduct the services and shipments in this relation.',
      jsonSchemaExamples: ['driver-Peter'],
    }),
  ),
})

export type JobRelation = Schema.Schema.Type<typeof JobRelationSchema>

export const LineStringSchema = Schema.Struct({
  coordinates: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'A list of coordinate pairs or triples, `[lon,lat]` or `[lon,lat,elevation]`.\n',
    }),
  ),
  type: Schema.optionalKey(Schema.String),
})

export type LineString = Schema.Schema.Type<typeof LineStringSchema>

export const VehicleProfileIdSchema = Schema.Literals([
  'car',
  'bike',
  'foot',
  'hike',
  'mtb',
  'racingbike',
  'scooter',
  'truck',
  'small_truck',
]).pipe(Schema.withDecodingDefault(Effect.succeed('car')))

export type VehicleProfileId = Schema.Schema.Type<typeof VehicleProfileIdSchema>

export const MatrixRequestSchema = Schema.Struct({
  fail_fast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Specifies whether or not the matrix calculation should return with an error as soon as possible in case some points cannot be found or some points are not connected. If set to `false` the time/weight/distance matrix will be calculated for all valid points and contain the `null` value for all entries that could not be calculated. The `hint` field of the response will also contain additional information about what went wrong (see its documentation).',
  }),
  from_curbsides: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'See `curbsides`of symmetrical matrix' }),
  ),
  from_point_hints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'See `point_hints`of symmetrical matrix' }),
  ),
  from_points: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'The starting points for the routes in an array of `[longitude,latitude]`. For instance, if you want to calculate three routes from point A such as A->1, A->2, A->3 then you have one `from_point` parameter and three `to_point` parameters.',
    }),
  ),
  out_arrays: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies which matrices should be included in the response. Specify one or more of the following options `weights`, `times`, `distances`. The units of the entries of `distances` are meters, of `times` are seconds and of `weights` is arbitrary and it can differ for different vehicles or versions of this API.',
    }),
  ),
  snap_preventions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'See `snap_preventions` of symmetrical matrix',
    }),
  ),
  to_curbsides: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'See `curbsides`of symmetrical matrix' }),
  ),
  to_point_hints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'See `point_hints`of symmetrical matrix' }),
  ),
  to_points: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'The destination points for the routes in an array of `[longitude,latitude]`.',
    }),
  ),
  turn_costs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Specifies if turn restrictions should be considered. Enabling this option increases the matrix computation time. Only supported for motor vehicles and OpenStreetMap.',
  }),
  vehicle: Schema.optionalKey(
    (() => {
      const M0 = VehicleProfileIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      from_point_hints: ['Copenhagen Street', 'Richmond Avenue', 'White Lion Street'],
      from_points: [
        [-0.11379003524780275, 51.53664617804063],
        [-0.10866165161132814, 51.538621486960956],
        [-0.11059284210205078, 51.53245503603458],
      ],
      out_arrays: ['weights', 'times', 'distances'],
      to_point_hints: ['Cannon', 'Cornhill'],
      to_points: [
        [-0.09576559066772462, 51.512882367963456],
        [-0.08797645568847656, 51.51317615367198],
      ],
      vehicle: 'car',
    },
  ],
})

export type MatrixRequest = Schema.Schema.Type<typeof MatrixRequestSchema>

export const ResponseInfoSchema = Schema.Struct({
  copyrights: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Attribution according to our documentation is necessary if no white-label option included.',
    }),
  ),
  took: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'Additional information for your request' })

export type ResponseInfo = Schema.Schema.Type<typeof ResponseInfoSchema>

export const MatrixResponseSchema = Schema.Struct({
  distances: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'The distance matrix for the specified points in the same order as the time matrix. The distances are in meters. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
    }),
  ),
  hints: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        details: Schema.optionalKey(
          Schema.String.annotate({ description: 'Details of this hint' }),
        ),
        invalid_from_points: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'Optional. An array of from_point indices of points that could not be found. Will only be added if `fail_fast=false` and some `from_point`s were not found.`',
          }),
        ),
        invalid_to_points: Schema.optionalKey(
          Schema.Array(Schema.Number).annotate({
            description:
              'Optional. An array of to_point indices of points that could not be found. Will only be added if `fail_fast=false` and some `to_point`s were not found.`',
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({ description: 'Short description of this hint' }),
        ),
        point_pairs: Schema.optionalKey(
          Schema.Array(Schema.Array(Schema.Number)).annotate({
            description:
              'Optional. An array of two-element arrays representing the from/to_point indices of points for which no connection could be found. Will only be added if `fail_fast=false` and some connections were not found.',
          }),
        ),
      }),
    ).annotate({ description: 'Optional. Additional response data.' }),
  ),
  info: Schema.optionalKey(ResponseInfoSchema),
  times: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'The time matrix for the specified points in the order [[from1->to1, from1->to2, ...], [from2->to1, from2->to2, ...], ...]. The times are in seconds. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
    }),
  ),
  weights: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'The weight matrix for the specified points in the same order as the time matrix. The weights for different vehicles can have a different unit but the weights array is perfectly suited as input for Vehicle Routing Problems as it is currently faster to calculate. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      distances: [
        [0, 97653, 48887],
        [97426, 0, 121035],
        [49006, 121049, 0],
      ],
      info: { copyrights: ['GraphHopper', 'OpenStreetMap contributors'] },
      times: [
        [0, 4197, 2994],
        [4192, 0, 6074],
        [3006, 6062, 0],
      ],
      weights: [
        [0, 5662.551, 3727.147],
        [5653.807, 0, 7889.653],
        [3741.528, 7878.365, 0],
      ],
    },
  ],
})

export type MatrixResponse = Schema.Schema.Type<typeof MatrixResponseSchema>

export const ObjectiveSchema = Schema.Struct({
  type: Schema.Literals(['min', 'min-max'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('min')))
    .annotate({
      description:
        'Type of objective function, i.e. `min` or `min-max`.\n\n * `min`: Minimizes the objective value.\n * `min-max`: Minimizes the maximum objective value.\n\nFor instance, `min` -> `vehicles` minimizes the number of employed vehicles.\n`min` -> `completion_time` minimizes the sum of your vehicle routes\' completion time.\n\nIf you use, for example, `min-max` -> `completion_time`, it minimizes the maximum of your vehicle routes\' completion time, i.e. it minimizes the overall makespan.\nThis only makes sense if you have more than one vehicle. In case of one vehicle, switching from `min` to `min-max` should not have any impact.\nIf you have more than one vehicle, then the algorithm tries to constantly move stops from one vehicle to another such that\nthe completion time of longest vehicle route can be further reduced. For example, if you have one vehicle that takes 8 hours\nto serve all customers, adding another vehicle (and using `min-max`) might halve the time to serve all customers to 4 hours. However,\nthis usually comes with higher transport costs.\n\nIf you want to minimize `vehicles` first and, second, `completion_time`, you can also combine different objectives like this:\n\n```json\n"objectives" : [\n   {\n      "type": "min",\n      "value": "vehicles"\n   },\n   {\n      "type": "min",\n      "value": "completion_time"\n   }\n]\n```\n\nIf you want to balance activities or the number of stops among all employed drivers, you need to specify it as follows:\n\n```json\n"objectives" : [\n   {\n      "type": "min-max",\n      "value": "completion_time"\n   },\n   {\n      "type": "min-max",\n      "value": "activities"\n   }\n]\n```\n',
    }),
  value: Schema.Literals(['completion_time', 'transport_time', 'vehicles', 'activities'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('transport_time')))
    .annotate({
      description:
        "The value of the objective function.\nThe objective value `transport_time` solely considers the time\nyour drivers spend on the road, i.e. transport time. In contrary to `transport_time`, `completion_time` also takes waiting times at customer sites into account.\nThe `completion_time` of a route is defined as the time from starting to ending the route,\ni.e. the route's transport time, the sum of waiting times plus the sum of activity durations.\nNote that choosing `transport_time` or `completion_time` only makes a difference if you specified time windows for your services/shipments since only in\nscenarios with time windows waiting times can occur.\nThe objective value `vehicles` can only be used along with `min` and minimizes vehicles.\n",
    }),
}).annotate({ jsonSchemaExamples: [{ type: 'min', value: 'vehicles' }] })

export type Objective = Schema.Schema.Type<typeof ObjectiveSchema>

export const TimeWindowSchema = Schema.Struct({
  earliest: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Specifies the opening time of the time window in seconds, i.e. the earliest time the service can start.',
    }),
  latest: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(9223372036854775808n)))
    .annotate({
      description:
        'Specifies the closing time of the time window in seconds, i.e. the latest time the service can start.',
    }),
})

export type TimeWindow = Schema.Schema.Type<typeof TimeWindowSchema>

export const StopSchema = Schema.Struct({
  address: Schema.optionalKey(
    AddressSchema.annotate({ description: 'Specifies pickup or delivery address.' }),
  ),
  duration: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(604800n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Specifies the duration of the pickup or delivery in seconds, e.g. how long it takes unload items at the customer site.',
      jsonSchemaExamples: [1800],
    }),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Group this stop belongs to. See the group relation and [this post](https://discuss.graphhopper.com/t/4040) on how to utilize this.',
      jsonSchemaExamples: ['ASAP'],
    }),
  ),
  preparation_time: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(604800n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Specifies the preparation time in seconds. It can be used to model parking lot search time since if you have 3 identical locations in a row, it only falls due once.',
      jsonSchemaExamples: [300],
    }),
  time_windows: Schema.optionalKey(
    Schema.Array(TimeWindowSchema).annotate({
      description:
        'Specifies an array of time window objects (see time window object below). For example, if an item needs to be delivered between 7am and 10am then specify the array as follows: [ { "earliest": 25200, "latest" : 32400 } ] (starting the day from 0 in seconds).',
      jsonSchemaExamples: [
        [
          { earliest: 32400, latest: 36000 },
          { earliest: 50400, latest: 54000 },
        ],
      ],
    }),
  ),
})

export type Stop = Schema.Schema.Type<typeof StopSchema>

export const PickupSchema = StopSchema

export type Pickup = Schema.Schema.Type<typeof PickupSchema>

export const ServiceSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  allowed_vehicles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies an array of allowed vehicles, i.e. array of vehicle ids. For example, if this service can only be conducted EITHER by `technician_peter` OR `technician_stefan` specify this as follows: `["technician_peter","technician_stefan"]`.',
      jsonSchemaExamples: [['technician_peter', 'technician_stefan']],
    }),
  ),
  disallowed_vehicles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Specifies an array of disallowed vehicles, i.e. array of vehicle ids.',
      jsonSchemaExamples: [['driver-A', 'driver-B']],
    }),
  ),
  duration: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(604800n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Specifies the duration of the service in seconds, i.e. how long it takes at the customer site.',
      jsonSchemaExamples: [1800],
    }),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Group this service belongs to. See the group relation and [this post](https://discuss.graphhopper.com/t/4040) on how to utilize this.',
      jsonSchemaExamples: ['group-A'],
    }),
  ),
  id: Schema.String.annotate({
    description:
      'Specifies the id of the service. Ids need to be unique so there must not be two services/shipments with the same id.',
    jsonSchemaExamples: ['7fe77504-7df8-4497-843c-02d70b6490ce'],
  }),
  max_time_in_vehicle: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(9223372036854775808n)))
    .annotate({
      description:
        'Specifies the maximum time in seconds a delivery can stay in the vehicle. Currently, it only works with services of "type":"delivery".',
      jsonSchemaExamples: [900],
    }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaningful name for service, e.g. `"deliver pizza"`.',
      jsonSchemaExamples: ['delivery pizza'],
    }),
  ),
  preparation_time: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(604800n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Specifies the preparation time in seconds. It can be used to model parking lot search time since if you have 3 identical locations in a row, it only falls due once.',
      jsonSchemaExamples: [300],
    }),
  priority: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Specifies the priority. Can be 1 = high priority to 10 = low priority. Often there are more services/shipments than the available vehicle fleet can handle. Then you can set priorities to differentiate high priority tasks from those that could be left unassigned. I.e. the lower the priority the earlier these tasks are omitted in the solution.',
      jsonSchemaExamples: [1],
    }),
  required_skills: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies an array of required skills, i.e. array of string (not case sensitive). For example, if this service needs to be conducted by a technician having a `drilling_machine` and a `screw_driver` then specify the array as follows: `["drilling_machine","screw_driver"]`. This means that the service can only be done by a vehicle (technician) that has the skills `drilling_machine` AND `screw_driver` in its skill array. Otherwise it remains unassigned.',
      jsonSchemaExamples: [['drilling_machine', 'screw_driver']],
    }),
  ),
  size: Schema.Array(Schema.Number.check(Schema.isInt32()))
    .pipe(Schema.withDecodingDefault(Effect.succeed([0])))
    .annotate({
      description:
        'Size can have multiple dimensions and should be in line with the capacity dimension array of the vehicle type. For example, if the item that needs to be delivered has two size dimension, volume and weight, then specify it as follow [ 20, 5 ] assuming a volume of 20 and a weight of 5.',
      jsonSchemaExamples: [[30, 5, 1]],
    }),
  time_windows: Schema.optionalKey(
    Schema.Array(TimeWindowSchema).annotate({
      description:
        'Specifies an array of time window objects (see time_window object below). Specify the time either with the recommended Unix time stamp (the number of seconds since 1970-01-01) or you can also count the seconds relative to Monday morning 00:00 and define the whole week in seconds. For example, Monday 9am is then represented by 9hour * 3600sec/hour = 32400. In turn, Wednesday 1pm corresponds to 2day * 24hour/day * 3600sec/hour + 1day * 13hour/day * 3600sec/hour = 219600. See this tutorial for more information.',
      jsonSchemaExamples: [
        [
          { earliest: 32400, latest: 36000 },
          { earliest: 50400, latest: 54000 },
        ],
      ],
    }),
  ),
  type: Schema.Literals(['service', 'pickup', 'delivery'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('service')))
    .annotate({
      description:
        'Specifies type of service. This makes a difference if items are loaded or unloaded, i.e. if one of the size dimensions > 0. If it is specified as `service` or `pickup`, items are loaded and will stay in the vehicle for the rest of the route (and thus consumes capacity for the rest of the route). If it is a `delivery`, items are implicitly loaded at the beginning of the route and will stay in the route until delivery (and thus releases capacity for the rest of the route).',
      jsonSchemaExamples: ['delivery'],
    }),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ShipmentSchema = Schema.Struct({
  allowed_vehicles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies an array of allowed vehicles, i.e. array of vehicle ids. For example, if this shipment can only be conducted EITHER by "technician_peter" OR "technician_stefan" specify this as follows: ["technician_peter","technician_stefan"].',
      jsonSchemaExamples: [['technician_peter', 'technician_stefan']],
    }),
  ),
  delivery: StopSchema,
  disallowed_vehicles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Specifies an array of disallowed vehicles, i.e. array of vehicle ids.',
      jsonSchemaExamples: [['driver-A', 'driver-B']],
    }),
  ),
  id: Schema.String.annotate({
    description:
      'Specifies the id of the shipment. Ids need to be unique so there must not be two services/shipments with the same id.',
    jsonSchemaExamples: ['7fe77504-7df8-4497-843c-02d70b6490ce'],
  }),
  max_time_in_vehicle: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(9223372036854775808n)))
    .annotate({
      description: 'Specifies the maximum time in seconds a shipment can stay in the vehicle.',
      jsonSchemaExamples: [1800],
    }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaningful name for shipment, e.g. "pickup and deliver pizza to Peter".',
      jsonSchemaExamples: ['pickup and deliver pizza to Peter'],
    }),
  ),
  pickup: StopSchema,
  priority: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Specifies the priority. Can be 1 = high priority to 10 = low priority. Often there are more services/shipments than the available vehicle fleet can handle. Then you can set priorities to differentiate high priority tasks from those that could be left unassigned. I.e. the lower the priority the earlier these tasks are omitted in the solution.',
      jsonSchemaExamples: [1],
    }),
  required_skills: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies an array of required skills, i.e. array of string (not case sensitive). For example, if this shipment needs to be conducted by a technician having a `drilling_machine` and a `screw_driver` then specify the array as follows: `["drilling_machine","screw_driver"]`. This means that the service can only be done by a vehicle (technician) that has the skills `drilling_machine` AND `screw_driver` in its skill array. Otherwise it remains unassigned.',
      jsonSchemaExamples: [['drilling_machine', 'screw_driver']],
    }),
  ),
  size: Schema.Array(Schema.Number.check(Schema.isInt32()))
    .pipe(Schema.withDecodingDefault(Effect.succeed([0])))
    .annotate({
      description:
        'Size can have multiple dimensions and should be in line with the capacity dimension array of the vehicle type. For example, if the item that needs to be delivered has two size dimension, volume and weight, then specify it as follow [ 20, 5 ] assuming a volume of 20 and a weight of 5.',
      jsonSchemaExamples: [[3]],
    }),
})

export type Shipment = Schema.Schema.Type<typeof ShipmentSchema>

export const VehicleTypeSchema = Schema.Struct({
  capacity: Schema.Array(Schema.Number.check(Schema.isInt32()))
    .pipe(Schema.withDecodingDefault(Effect.succeed([0])))
    .annotate({
      description:
        'Specifies an array of capacity dimension values which need to be int values. For example, if there are two dimensions such as volume and weight then it needs to be defined as [ 1000, 300 ] assuming a maximum volume of 1000 and a maximum weight of 300.',
      jsonSchemaExamples: [[100, 500]],
    }),
  consider_traffic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Specifies whether traffic should be considered. if "tomtom" is used and this is false, free flow travel times from "tomtom" are calculated. If this is true, historical traffic info are used. We do not yet have traffic data for "openstreetmap", thus, setting this true has no effect at all.',
    },
  ),
  cost_per_activation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**_BETA feature_**! Cost parameter vehicle activation, i.e. fixed costs per vehicle',
    }),
  ),
  cost_per_meter: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**_BETA feature_**! Cost parameter per distance unit, here meter is used',
    }),
  ),
  cost_per_second: Schema.optionalKey(
    Schema.Number.annotate({
      description: '**_BETA feature_**! Cost parameter per time unit, here second is used',
    }),
  ),
  network_data_provider: Schema.Literals(['openstreetmap', 'tomtom'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('openstreetmap')))
    .annotate({
      description:
        'Specifies the network data provider. Either use [`openstreetmap`](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) (default) or [`tomtom`](#section/Map-Data-and-Routing-Profiles/TomTom) (add-on required).',
    }),
  profile: Schema.optionalKey(
    (() => {
      const M0 = Schema.Unknown.annotate({
        description:
          'Specifies the vehicle profile of this type. The profile is used to determine the network, speed and other physical attributes to use for routing the vehicle.',
      })
      const M1 = VehicleProfileIdSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  service_time_factor: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      'Specifies a service time factor for this vehicle type. If the vehicle/driver that uses this type is able to conduct the service as double as fast as it is determined in the corresponding service or shipment then set it to 0.5.',
  }),
  speed_factor: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      'Specifies a speed factor for this vehicle type. If the vehicle that uses this type needs to be only half as fast as what is actually calculated with our routing engine then set the speed factor to 0.5.',
  }),
  type_id: Schema.String.annotate({
    description:
      'Specifies the id of the vehicle type. If a vehicle needs to be of this type, it should refer to this with its type_id attribute.',
    jsonSchemaExamples: ['my-own-type'],
  }),
})

export type VehicleType = Schema.Schema.Type<typeof VehicleTypeSchema>

export const TimeWindowBreakSchema = Schema.Struct({
  duration: Schema.Union([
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
    .annotate({
      description: 'Specifies the duration of the break in seconds.',
      jsonSchemaExamples: [2700],
    }),
  earliest: Schema.Union([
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
    .annotate({
      description: 'Specifies the earliest start time of the break in seconds.',
      jsonSchemaExamples: [1550136467],
    }),
  latest: Schema.Union([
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
    .annotate({
      description: 'Specifies the latest start time of break in seconds.',
      jsonSchemaExamples: [1550148467],
    }),
})

export type TimeWindowBreak = Schema.Schema.Type<typeof TimeWindowBreakSchema>

export const VehicleSchema = Schema.Struct({
  break: Schema.optionalKey(Schema.Union([TimeWindowBreakSchema, DriveTimeBreakSchema])),
  earliest_start: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Earliest start of vehicle in seconds. It is recommended to use the unix timestamp.',
    }),
  end_address: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'If this is omitted AND return_to_depot is true then the vehicle needs to return to its start_address.',
    }),
  ),
  latest_end: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(9223372036854775808n)))
    .annotate({
      description:
        'Latest end of vehicle in seconds, i.e. the time the vehicle needs to be at its end location at latest.',
    }),
  max_activities: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Specifies the maximum number of activities a vehicle can conduct.',
      jsonSchemaExamples: [24],
    }),
  ),
  max_distance: Schema.optionalKey(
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
      .annotate({
        description: 'Specifies the maximum distance (in meters) a vehicle can go.',
        jsonSchemaExamples: [400000],
      }),
  ),
  max_driving_time: Schema.optionalKey(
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
      .annotate({
        description:
          'Specifies the maximum drive time (in seconds) a vehicle/driver can go, i.e. the maximum time on the road (service and waiting times are not included here)',
        jsonSchemaExamples: [28800],
      }),
  ),
  max_jobs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Specifies the maximum number of jobs a vehicle can load.',
      jsonSchemaExamples: [12],
    }),
  ),
  min_jobs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the minimum number of jobs a vehicle should load. This is a soft constraint, i.e. if it is not possible to fulfill “min_jobs”, we will still try to get as close as possible to this constraint.',
      jsonSchemaExamples: [12],
    }),
  ),
  move_to_end_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether a vehicle should be moved even though it has not been assigned any jobs.',
    }),
  ),
  return_to_depot: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "If it is false, the algorithm decides where to end the vehicle route. It ends in one of your customers' locations. The end is chosen such that it contributes to the overall objective function, e.g. min transport_time. If it is true, you can either specify a specific end location (which is then regarded as end depot) or you can leave it and the driver returns to its start location.",
  }),
  skills: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of skills, i.e. array of string (not case sensitive).',
      jsonSchemaExamples: [['drilling_maschine', 'screw_driver']],
    }),
  ),
  start_address: AddressSchema,
  type_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default-type'))).annotate({
    description:
      'The type ID assigns a vehicle type to this vehicle. You can specify types in the array of vehicle types. If you omit the type ID, the default type is used. The default type is a `car` with a capacity of 0.',
    jsonSchemaExamples: ['my-own-type'],
  }),
  vehicle_id: Schema.String.annotate({
    description:
      'Specifies the ID of the vehicle. Ids must be unique, i.e. if there are two vehicles with the same ID, an error is returned.',
    jsonSchemaExamples: ['vehicle-1'],
  }),
})

export type Vehicle = Schema.Schema.Type<typeof VehicleSchema>

export const RequestSchema = Schema.Struct({
  algorithm: Schema.optionalKey(AlgorithmSchema),
  configuration: Schema.optionalKey(
    ConfigurationSchema.annotate({ description: 'Specifies general configurations.' }),
  ),
  cost_matrices: Schema.optionalKey(
    Schema.Array(CostMatrixSchema).annotate({
      description: 'Specifies your own tranport time and distance matrices.',
      jsonSchemaExamples: [
        [
          {
            data: {
              distances: [
                [0, 1000, 1400, 2000, 0, 4000],
                [1000, 0, 1000, 2100, 1000, 4000],
                [1400, 1000, 0, 1100, 1100, 4000],
                [2000, 2100, 1100, 0, 1200, 4000],
                [0, 1000, 1400, 2000, 0, 4000],
                [4000, 4000, 4000, 4000, 4000, 4000],
              ],
              times: [
                [0, 1000, 1400, 2000, 0, 4000],
                [1000, 0, 1000, 2100, 1000, 4000],
                [1400, 1000, 0, 1100, 1100, 4000],
                [2000, 2100, 1100, 0, 1200, 4000],
                [0, 1000, 1400, 2000, 0, 4000],
                [4000, 4000, 4000, 4000, 4000, 4000],
              ],
            },
            location_ids: [
              'start',
              'Dammstrasse',
              'Bergstrasse',
              'Koppstrasse',
              'start2',
              'nirvana',
            ],
            profile: 'car',
          },
        ],
      ],
    }),
  ),
  objectives: Schema.optionalKey(
    Schema.Array(ObjectiveSchema).annotate({
      description:
        'Specifies an objective function. The vehicle routing problem is solved in such a way that this objective function is minimized.',
      jsonSchemaExamples: [
        [
          { type: 'min', value: 'vehicles' },
          { type: 'min', value: 'completion_time' },
        ],
      ],
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(Schema.Union([JobRelationSchema, GroupRelationSchema])).annotate({
      description: 'Defines additional relationships between orders.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(ServiceSchema).annotate({
      description:
        'Specifies the orders of the type "service". These are, for example, pick-ups, deliveries or other stops that are to be approached by the specified vehicles. Each of these orders contains only one location.',
    }),
  ),
  shipments: Schema.optionalKey(
    Schema.Array(ShipmentSchema).annotate({
      description:
        'Specifies the available shipments. Each shipment contains a pickup and a delivery stop, which must be processed one after the other.',
    }),
  ),
  vehicle_types: Schema.optionalKey(
    Schema.Array(VehicleTypeSchema).annotate({
      description:
        'Specifies the available vehicle types. These types can be assigned to vehicles.',
    }),
  ),
  vehicles: Schema.optionalKey(
    Schema.Array(VehicleSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Specifies the available vehicles.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      configuration: {
        routing: {
          calc_points: true,
          snap_preventions: ['motorway', 'trunk', 'tunnel', 'bridge', 'ferry'],
        },
      },
      objectives: [
        { type: 'min', value: 'vehicles' },
        { type: 'min', value: 'completion_time' },
      ],
      services: [
        {
          address: { lat: 52.537338, location_id: '13.375854_52.537338', lon: 13.375854 },
          id: 's-1',
          name: 'visit-Joe',
          size: [1],
          time_windows: [{ earliest: 1554805329, latest: 1554806329 }],
        },
        {
          address: { lat: 52.525851, location_id: '13.393364_52.525851', lon: 13.393364 },
          id: 's-2',
          name: 'serve-Peter',
          size: [1],
        },
        {
          address: { lat: 52.523543, location_id: '13.416882_52.523543', lon: 13.416882 },
          id: 's-3',
          name: 'visit-Michael',
          size: [1],
        },
        {
          address: { lat: 52.514038, location_id: '13.395767_52.514038', lon: 13.395767 },
          id: 's-4',
          name: 'do nothing',
          size: [1],
        },
      ],
      shipments: [
        {
          delivery: {
            address: { lat: 52.513614, location_id: '13.380575_52.513614', lon: 13.380575 },
          },
          id: '7fe77504-7df8-4497-843c-02d70b6490ce',
          name: 'pickup and deliver pizza to Peter',
          pickup: {
            address: { lat: 52.529961, location_id: '13.387613_52.529961', lon: 13.387613 },
          },
          priority: 1,
          required_skills: ['physical strength'],
          size: [1],
        },
      ],
      vehicle_types: [{ capacity: [10], profile: 'bike', type_id: 'cargo-bike' }],
      vehicles: [
        {
          earliest_start: 1554804329,
          latest_end: 1554808329,
          max_jobs: 3,
          start_address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
          type_id: 'cargo-bike',
          vehicle_id: 'vehicle-1',
        },
        {
          earliest_start: 1554804329,
          latest_end: 1554808329,
          max_jobs: 3,
          skills: ['physical strength'],
          start_address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
          type_id: 'cargo-bike',
          vehicle_id: 'vehicle-2',
        },
      ],
    },
  ],
})

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const RoutePointSchema = Schema.Struct({
  coordinates: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  type: Schema.optionalKey(Schema.String),
})

export type RoutePoint = Schema.Schema.Type<typeof RoutePointSchema>

export const RouteSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(ActivitySchema).annotate({
      description: 'Array of activities',
      jsonSchemaExamples: [
        [
          {
            address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
            distance: 0,
            driving_time: 0,
            end_date_time: '2019-02-25T20:20+01:00',
            end_time: 1551122400,
            load_after: [0],
            location_id: 'berlin',
            preparation_time: 0,
            type: 'start',
            waiting_time: 0,
          },
          {
            address: { lat: 52.527094, location_id: '13.408642_52.527094', lon: 13.408642 },
            arr_date_time: '2019-02-25T20:25:13+01:00',
            arr_time: 1551122713,
            distance: 1777,
            driving_time: 313,
            end_date_time: '2019-02-25T20:25:13+01:00',
            end_time: 1551122713,
            id: 'berlin-2',
            load_after: [0],
            load_before: [0],
            location_id: '13.408642_52.527094',
            preparation_time: 0,
            type: 'service',
            waiting_time: 0,
          },
          {
            address: { lat: 52.527303, location_id: '13.398170_52.527303', lon: 13.39817 },
            arr_date_time: '2019-02-25T20:27:44+01:00',
            arr_time: 1551122864,
            distance: 2562,
            driving_time: 464,
            end_date_time: '2019-02-25T20:27:44+01:00',
            end_time: 1551122864,
            id: 'berlin-1',
            load_after: [0],
            load_before: [0],
            location_id: '13.398170_52.527303',
            preparation_time: 0,
            type: 'service',
            waiting_time: 0,
          },
          {
            address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
            arr_date_time: '2019-02-25T20:33:09+01:00',
            arr_time: 1551123189,
            distance: 4334,
            driving_time: 789,
            load_before: [0],
            location_id: 'berlin',
            preparation_time: 0,
            type: 'end',
            waiting_time: 0,
          },
        ],
      ],
    }),
  ),
  completion_time: Schema.optionalKey(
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
      .annotate({ description: 'Completion time of route in seconds', jsonSchemaExamples: [1800] }),
  ),
  distance: Schema.optionalKey(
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
      .annotate({ description: 'Distance of route in meter', jsonSchemaExamples: [10000] }),
  ),
  points: Schema.optionalKey(
    Schema.Array(RoutePointSchema).annotate({
      description: 'Array of route planning points',
      jsonSchemaExamples: [
        [
          {
            coordinates: [
              [13.4061, 52.53701],
              [13.40643, 52.53634],
              [13.4067, 52.53573],
              [13.40722, 52.53479],
              [13.40729, 52.53468],
              [13.40735, 52.53463],
              [13.41205, 52.53275],
              [13.41245, 52.53264],
              [13.41218, 52.53166],
              [13.41205, 52.53139],
              [13.41177, 52.53112],
              [13.41072, 52.53033],
              [13.41049, 52.53014],
              [13.4098, 52.52928],
              [13.40937, 52.5287],
              [13.40994, 52.52858],
              [13.41032, 52.52782],
              [13.41054, 52.52745],
              [13.41097, 52.52656],
              [13.41107, 52.5265],
              [13.41119, 52.52614],
              [13.41119, 52.52604],
              [13.41109, 52.52587],
              [13.40971, 52.52631],
              [13.40981, 52.52659],
              [13.40891, 52.52683],
              [13.40852, 52.52695],
            ],
            type: 'LineString',
          },
          {
            coordinates: [
              [13.40852, 52.52695],
              [13.4081, 52.52706],
              [13.40802, 52.52696],
              [13.40469, 52.52758],
              [13.4033, 52.52781],
              [13.40331, 52.52767],
              [13.40298, 52.52763],
              [13.40261, 52.52807],
              [13.39818, 52.52726],
            ],
            type: 'LineString',
          },
          {
            coordinates: [
              [13.39818, 52.52726],
              [13.39808, 52.52725],
              [13.39785, 52.52768],
              [13.39727, 52.52866],
              [13.39762, 52.52876],
              [13.3976, 52.52914],
              [13.39756, 52.52943],
              [13.39597, 52.53243],
              [13.39777, 52.5325],
              [13.39843, 52.53254],
              [13.39891, 52.53259],
              [13.40288, 52.53354],
              [13.40297, 52.53359],
              [13.40338, 52.534],
              [13.40466, 52.53419],
              [13.40433, 52.53503],
              [13.40443, 52.53511],
              [13.40541, 52.53611],
              [13.40547, 52.53615],
              [13.40643, 52.53634],
              [13.4061, 52.53701],
            ],
            type: 'LineString',
          },
        ],
      ],
    }),
  ),
  preparation_time: Schema.optionalKey(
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
      .annotate({ description: 'Preparation time of route in seconds' }),
  ),
  service_duration: Schema.optionalKey(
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
      .annotate({ description: 'Service duration of route in seconds' }),
  ),
  transport_time: Schema.optionalKey(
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
      .annotate({ description: 'Transport time of route in seconds', jsonSchemaExamples: [1800] }),
  ),
  vehicle_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of vehicle that operates route',
      jsonSchemaExamples: ['driver-stefan'],
    }),
  ),
  waiting_time: Schema.optionalKey(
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
      .annotate({ description: 'Waiting time of route in seconds' }),
  ),
})

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const SolutionSchema = Schema.Struct({
  completion_time: Schema.optionalKey(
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
      .annotate({
        description:
          'Overall completion time in seconds, i.e. the sum of each routes/drivers operation time.',
        jsonSchemaExamples: [12000],
      }),
  ),
  costs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Overall distance travelled in meter, i.e. the sum of each route's transport distance",
      jsonSchemaExamples: [1200],
    }),
  ),
  max_operation_time: Schema.optionalKey(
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
      .annotate({
        description: 'Operation time of longest route in seconds.',
        jsonSchemaExamples: [4000],
      }),
  ),
  no_unassigned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of jobs that could not be assigned to final solution.',
      jsonSchemaExamples: [1],
    }),
  ),
  no_vehicles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of employed vehicles.',
      jsonSchemaExamples: [10],
    }),
  ),
  preparation_time: Schema.optionalKey(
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
      .annotate({ description: 'Overall preparation time in seconds.' }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(RouteSchema).annotate({ description: 'An array of routes' }),
  ),
  service_duration: Schema.optionalKey(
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
      .annotate({ description: 'Overall service time in seconds.', jsonSchemaExamples: [1200] }),
  ),
  time: Schema.optionalKey(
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
      .annotate({ description: 'Use `transport_time` instead.', jsonSchemaDeprecated: true }),
  ),
  transport_time: Schema.optionalKey(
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
      .annotate({
        description:
          "Overall time travelled in seconds, i.e. the sum of each route's transport time.",
        jsonSchemaExamples: [12000],
      }),
  ),
  unassigned: Schema.optionalKey(
    Schema.Struct({
      breaks: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Id of unassigned breaks' })).annotate({
          description: 'An array of ids of unassigned breaks',
        }),
      ),
      details: Schema.optionalKey(
        Schema.Array(DetailSchema).annotate({
          description: 'An array of details, i.e. reason for unassigned services or shipments',
          jsonSchemaExamples: [
            [
              { code: 3, id: 'service-1', reason: 'does not fit into any vehicle due to capacity' },
              {
                code: 27,
                id: 'service-2',
                reason: 'could not be assigned due to max job constraint',
              },
              { code: 2, id: 'shipment-5', reason: 'cannot be visited within time window' },
            ],
          ],
        }),
      ),
      services: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: 'Id of unassigned service' })).annotate({
          description: 'An array of ids of unassigned services',
          jsonSchemaExamples: [['service-1', 'service-3']],
        }),
      ),
      shipments: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Id of unassigned shipments' }),
        ).annotate({
          description: 'An array of ids of unassigned shipments',
          jsonSchemaExamples: [['shipment-5']],
        }),
      ),
    }),
  ),
  waiting_time: Schema.optionalKey(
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
      .annotate({ description: 'Overall waiting time in seconds.', jsonSchemaExamples: [200] }),
  ),
}).annotate({ description: 'Only available if status field indicates `finished`.' })

export type Solution = Schema.Schema.Type<typeof SolutionSchema>

export const ResponseSchema = Schema.Struct({
  copyrights: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Attribution' })).annotate({
      jsonSchemaExamples: [['GraphHopper', 'OpenStreetMap contributors']],
    }),
  ),
  processing_time: Schema.optionalKey(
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
      .annotate({
        description:
          'Processing time in ms. If job is still waiting in queue, processing_time is 0',
        jsonSchemaExamples: [900000],
      }),
  ),
  solution: Schema.optionalKey(SolutionSchema),
  status: Schema.optionalKey(
    Schema.Literals(['waiting_in_queue', 'processing', 'finished']).annotate({
      description: 'Indicates the current status of the job',
      jsonSchemaExamples: ['finished'],
    }),
  ),
  waiting_time_in_queue: Schema.optionalKey(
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
      .annotate({ description: 'Waiting time in ms', jsonSchemaExamples: [300000] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      copyrights: ['GraphHopper', 'OpenStreetMap contributors'],
      job_id: 'd62fcadd-c84a-4298-90b5-28550125bec5',
      processing_time: 459,
      solution: {
        completion_time: 4172,
        costs: 438,
        distance: 17994,
        max_operation_time: 2465,
        no_unassigned: 0,
        no_vehicles: 2,
        preparation_time: 0,
        routes: [
          {
            activities: [
              {
                address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
                distance: 0,
                driving_time: 0,
                end_date_time: null,
                end_time: 1554804329,
                load_after: [0],
                location_id: 'berlin',
                preparation_time: 0,
                type: 'start',
                waiting_time: 0,
              },
              {
                address: { lat: 52.529961, location_id: '13.387613_52.529961', lon: 13.387613 },
                arr_date_time: null,
                arr_time: 1554804789,
                distance: 2012,
                driving_time: 460,
                end_date_time: null,
                end_time: 1554804789,
                id: '7fe77504-7df8-4497-843c-02d70b6490ce',
                load_after: [1],
                load_before: [0],
                location_id: '13.387613_52.529961',
                preparation_time: 0,
                type: 'pickupShipment',
                waiting_time: 0,
              },
              {
                address: { lat: 52.513614, location_id: '13.380575_52.513614', lon: 13.380575 },
                arr_date_time: null,
                arr_time: 1554805344,
                distance: 4560,
                driving_time: 1015,
                end_date_time: null,
                end_time: 1554805344,
                id: '7fe77504-7df8-4497-843c-02d70b6490ce',
                load_after: [0],
                load_before: [1],
                location_id: '13.380575_52.513614',
                preparation_time: 0,
                type: 'deliverShipment',
                waiting_time: 0,
              },
              {
                address: { lat: 52.514038, location_id: '13.395767_52.514038', lon: 13.395767 },
                arr_date_time: null,
                arr_time: 1554805632,
                distance: 5887,
                driving_time: 1303,
                end_date_time: null,
                end_time: 1554805632,
                id: 's-4',
                load_after: [1],
                load_before: [0],
                location_id: '13.395767_52.514038',
                preparation_time: 0,
                type: 'service',
                waiting_time: 0,
              },
              {
                address: { lat: 52.523543, location_id: '13.416882_52.523543', lon: 13.416882 },
                arr_date_time: null,
                arr_time: 1554806253,
                distance: 8486,
                driving_time: 1924,
                end_date_time: null,
                end_time: 1554806253,
                id: 's-3',
                load_after: [2],
                load_before: [1],
                location_id: '13.416882_52.523543',
                preparation_time: 0,
                type: 'service',
                waiting_time: 0,
              },
              {
                address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
                arr_date_time: null,
                arr_time: 1554806794,
                distance: 10618,
                driving_time: 2465,
                load_before: [2],
                location_id: 'berlin',
                preparation_time: 0,
                type: 'end',
                waiting_time: 0,
              },
            ],
            completion_time: 2465,
            distance: 10618,
            points: [
              {
                coordinates: [
                  [13.40608, 52.53701],
                  [13.40643, 52.53631],
                  [13.40554, 52.53616],
                  [13.4054, 52.53608],
                  [13.40445, 52.53513],
                  [13.40436, 52.53509],
                  [13.40428, 52.53508],
                  [13.40463, 52.53419],
                  [13.40451, 52.53419],
                  [13.4034, 52.53401],
                  [13.403, 52.53359],
                  [13.40291, 52.53354],
                  [13.40268, 52.53347],
                  [13.39888, 52.53259],
                  [13.39839, 52.53253],
                  [13.39812, 52.53251],
                  [13.39616, 52.53243],
                  [13.39579, 52.5324],
                  [13.38973, 52.53173],
                  [13.39163, 52.53025],
                  [13.38797, 52.52935],
                  [13.38763, 52.52996],
                ],
                type: 'LineString',
              },
              {
                coordinates: [
                  [13.38763, 52.52996],
                  [13.38739, 52.53039],
                  [13.38724, 52.53036],
                  [13.38464, 52.52929],
                  [13.38538, 52.52871],
                  [13.38634, 52.52792],
                  [13.38638, 52.52779],
                  [13.38657, 52.52763],
                  [13.38676, 52.52741],
                  [13.38698, 52.52713],
                  [13.38704, 52.52701],
                  [13.38753, 52.524],
                  [13.3877, 52.52307],
                  [13.3878, 52.52282],
                  [13.38788, 52.52252],
                  [13.38802, 52.52174],
                  [13.38519, 52.52009],
                  [13.38539, 52.5191],
                  [13.38548, 52.51852],
                  [13.38042, 52.51819],
                  [13.38071, 52.5167],
                  [13.38076, 52.51652],
                  [13.38084, 52.51634],
                  [13.3821, 52.51396],
                  [13.38055, 52.51365],
                ],
                type: 'LineString',
              },
              {
                coordinates: [
                  [13.38055, 52.51365],
                  [13.38229, 52.514],
                  [13.38363, 52.51429],
                  [13.3848, 52.51445],
                  [13.38504, 52.51358],
                  [13.39124, 52.51397],
                  [13.3911, 52.51488],
                  [13.39303, 52.51499],
                  [13.39317, 52.5141],
                  [13.39548, 52.51419],
                  [13.39571, 52.51421],
                ],
                type: 'LineString',
              },
              {
                coordinates: [
                  [13.39571, 52.51421],
                  [13.39695, 52.51434],
                  [13.39674, 52.51523],
                  [13.39742, 52.51531],
                  [13.39873, 52.51558],
                  [13.39846, 52.51599],
                  [13.39825, 52.51729],
                  [13.39805, 52.51755],
                  [13.39892, 52.51761],
                  [13.39917, 52.51764],
                  [13.39964, 52.51775],
                  [13.40009, 52.51791],
                  [13.40034, 52.51797],
                  [13.4021, 52.51864],
                  [13.40288, 52.51896],
                  [13.40375, 52.51936],
                  [13.40498, 52.52001],
                  [13.40463, 52.5203],
                  [13.40311, 52.52144],
                  [13.40442, 52.52189],
                  [13.40448, 52.52192],
                  [13.40451, 52.52195],
                  [13.40473, 52.52199],
                  [13.40504, 52.52208],
                  [13.40572, 52.52235],
                  [13.40687, 52.52294],
                  [13.40693, 52.52299],
                  [13.40706, 52.52319],
                  [13.40738, 52.52378],
                  [13.40787, 52.52443],
                  [13.4079, 52.52453],
                  [13.40938, 52.52401],
                  [13.40962, 52.52398],
                  [13.41001, 52.52395],
                  [13.41072, 52.52391],
                  [13.41215, 52.52389],
                  [13.41233, 52.52386],
                  [13.4131, 52.5235],
                  [13.41288, 52.52333],
                  [13.41475, 52.52247],
                  [13.41496, 52.52264],
                  [13.41523, 52.52251],
                  [13.41633, 52.52338],
                  [13.41631, 52.52346],
                  [13.41654, 52.52364],
                  [13.41684, 52.52351],
                ],
                type: 'LineString',
              },
              {
                coordinates: [
                  [13.41684, 52.52351],
                  [13.41654, 52.52364],
                  [13.41631, 52.52346],
                  [13.4163, 52.52344],
                  [13.41587, 52.52363],
                  [13.41572, 52.5235],
                  [13.41409, 52.5242],
                  [13.41454, 52.52461],
                  [13.41454, 52.52466],
                  [13.41358, 52.52508],
                  [13.41366, 52.52514],
                  [13.41344, 52.52525],
                  [13.4133, 52.52514],
                  [13.41316, 52.5252],
                  [13.41107, 52.52585],
                  [13.41118, 52.52606],
                  [13.41118, 52.52616],
                  [13.41095, 52.52664],
                  [13.41097, 52.52678],
                  [13.41084, 52.52706],
                  [13.41057, 52.52747],
                  [13.41028, 52.52809],
                  [13.41032, 52.52821],
                  [13.4102, 52.52847],
                  [13.40999, 52.52875],
                  [13.40984, 52.52905],
                  [13.40982, 52.52914],
                  [13.40984, 52.52926],
                  [13.4104, 52.52998],
                  [13.4105, 52.53001],
                  [13.41064, 52.53016],
                  [13.41082, 52.5303],
                  [13.41198, 52.53107],
                  [13.4122, 52.53128],
                  [13.41232, 52.53143],
                  [13.41247, 52.53192],
                  [13.41267, 52.53245],
                  [13.41275, 52.53259],
                  [13.41215, 52.5327],
                  [13.40731, 52.53463],
                  [13.40608, 52.53701],
                ],
                type: 'LineString',
              },
            ],
            preparation_time: 0,
            service_duration: 0,
            transport_time: 2465,
            vehicle_id: 'vehicle-2',
            waiting_time: 0,
          },
          {
            activities: [
              {
                address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
                distance: 0,
                driving_time: 0,
                end_date_time: null,
                end_time: 1554804329,
                load_after: [0],
                location_id: 'berlin',
                preparation_time: 0,
                type: 'start',
                waiting_time: 0,
              },
              {
                address: { lat: 52.525851, location_id: '13.393364_52.525851', lon: 13.393364 },
                arr_date_time: null,
                arr_time: 1554804743,
                distance: 1884,
                driving_time: 414,
                end_date_time: null,
                end_time: 1554804743,
                id: 's-2',
                load_after: [1],
                load_before: [0],
                location_id: '13.393364_52.525851',
                preparation_time: 0,
                type: 'service',
                waiting_time: 0,
              },
              {
                address: { lat: 52.537338, location_id: '13.375854_52.537338', lon: 13.375854 },
                arr_date_time: null,
                arr_time: 1554805251,
                distance: 4205,
                driving_time: 922,
                end_date_time: null,
                end_time: 1554805329,
                id: 's-1',
                load_after: [2],
                load_before: [1],
                location_id: '13.375854_52.537338',
                preparation_time: 0,
                type: 'service',
                waiting_time: 78,
              },
              {
                address: { lat: 52.537, location_id: 'berlin', lon: 13.406 },
                arr_date_time: null,
                arr_time: 1554806036,
                distance: 7376,
                driving_time: 1629,
                load_before: [2],
                location_id: 'berlin',
                preparation_time: 0,
                type: 'end',
                waiting_time: 0,
              },
            ],
            completion_time: 1707,
            distance: 7376,
            points: [
              {
                coordinates: [
                  [13.40608, 52.53701],
                  [13.40674, 52.53571],
                  [13.40433, 52.53313],
                  [13.40271, 52.53149],
                  [13.40246, 52.53121],
                  [13.40148, 52.52999],
                  [13.40128, 52.52993],
                  [13.40118, 52.52988],
                  [13.40133, 52.5296],
                  [13.40138, 52.52951],
                  [13.40167, 52.52914],
                  [13.40188, 52.52895],
                  [13.398, 52.52885],
                  [13.39289, 52.52748],
                  [13.39354, 52.5264],
                  [13.39358, 52.52628],
                  [13.39324, 52.52575],
                  [13.39334, 52.52573],
                  [13.39339, 52.52584],
                ],
                type: 'LineString',
              },
              {
                coordinates: [
                  [13.39339, 52.52584],
                  [13.3934, 52.52599],
                  [13.39358, 52.52628],
                  [13.39354, 52.5264],
                  [13.39242, 52.52823],
                  [13.39381, 52.52852],
                  [13.38973, 52.53173],
                  [13.38717, 52.5315],
                  [13.38678, 52.5315],
                  [13.38641, 52.53147],
                  [13.38617, 52.53143],
                  [13.38607, 52.53155],
                  [13.38526, 52.53225],
                  [13.38501, 52.53252],
                  [13.38316, 52.53418],
                  [13.38179, 52.5355],
                  [13.38084, 52.53523],
                  [13.38081, 52.53531],
                  [13.3795, 52.53677],
                  [13.37941, 52.53682],
                  [13.37935, 52.53683],
                  [13.37919, 52.53682],
                  [13.37617, 52.5361],
                  [13.37502, 52.53698],
                  [13.37584, 52.53734],
                ],
                type: 'LineString',
              },
              {
                coordinates: [
                  [13.37584, 52.53734],
                  [13.37566, 52.53726],
                  [13.37515, 52.53763],
                  [13.37644, 52.53841],
                  [13.37807, 52.53935],
                  [13.37946, 52.5402],
                  [13.3796, 52.54019],
                  [13.37984, 52.54021],
                  [13.37988, 52.54012],
                  [13.38062, 52.53936],
                  [13.38169, 52.53832],
                  [13.38236, 52.5377],
                  [13.38363, 52.53661],
                  [13.38492, 52.53555],
                  [13.38613, 52.53447],
                  [13.38757, 52.53338],
                  [13.38791, 52.53354],
                  [13.38812, 52.53368],
                  [13.38833, 52.53392],
                  [13.38977, 52.53518],
                  [13.39003, 52.53539],
                  [13.39256, 52.53701],
                  [13.39316, 52.53739],
                  [13.39327, 52.53744],
                  [13.3936, 52.53757],
                  [13.40155, 52.53982],
                  [13.40357, 52.53715],
                  [13.40372, 52.53719],
                  [13.40465, 52.53727],
                  [13.4048, 52.53726],
                  [13.4059, 52.53736],
                  [13.40608, 52.53701],
                ],
                type: 'LineString',
              },
            ],
            preparation_time: 0,
            service_duration: 0,
            transport_time: 1629,
            vehicle_id: 'vehicle-1',
            waiting_time: 78,
          },
        ],
        service_duration: 0,
        time: 4094,
        transport_time: 4094,
        unassigned: { breaks: [], details: [], services: [], shipments: [] },
        waiting_time: 78,
      },
      status: 'finished',
      waiting_time_in_queue: 0,
    },
  ],
})

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const RouteRequestSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals(['round_trip', 'alternative_route']).annotate({
      description:
        'Rather than looking for the shortest or fastest path, this lets you solve two different problems related to routing:\nWith `round_trip`, the route will get you back to where you started. This is meant for fun (think of\na bike trip), so we will add some randomness. This requires `ch.disable=true`.\nWith `alternative_route`, we give you not one but several routes that are close to optimal, but\nnot too similar to each other. You can control both of these features with additional parameters, see below.\n',
    }),
  ),
  'alternative_route.max_paths': Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'If `algorithm=alternative_route`, this parameter sets the number of maximum paths which should be calculated. Increasing can lead to worse alternatives.\n',
    }),
  'alternative_route.max_share_factor': Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(0.6)),
  ).annotate({
    description:
      'If `algorithm=alternative_route`, this parameter specifies how similar an alternative route can be to the optimal route. Increasing can lead to worse alternatives.\n',
  }),
  'alternative_route.max_weight_factor': Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(1.4)),
  ).annotate({
    description:
      'If `algorithm=alternative_route`, this parameter sets the factor by which the alternatives routes can be longer than the optimal route. Increasing can lead to worse alternatives.\n',
  }),
  avoid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify which road classes and environments you would like to avoid.\nPossible values are `motorway`, `steps`, `track`, `toll`, `ferry`, `tunnel` and `bridge`.\nSeparate several values with `;`. Obviously not all the values make sense for all vehicle profiles e.g. `bike` is already forbidden on a `motorway`. Requires `ch.disable=true`.\n',
    }),
  ),
  block_area: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Block road access via a point with the format `latitude,longitude`\nor an area defined by a circle `lat,lon,radius` or a rectangle `lat1,lon1,lat2,lon2`.\nSeparate several values with `;`. Requires `ch.disable=true`.\n',
    }),
  ),
  calc_points: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If the points for the route should be calculated at all.\n',
  }),
  'ch.disable': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Use this parameter in combination with one or more parameters from below.\n',
  }),
  curbsides: Schema.optionalKey(
    Schema.Array(Schema.Literals(['any', 'right', 'left'])).annotate({
      description:
        'Optional parameter. It specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. You need to specify this parameter for either none or all points. Only supported for motor vehicles and OpenStreetMap.',
      jsonSchemaExamples: [['any', 'right']],
    }),
  ),
  debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If `true`, the output will be formatted.\n',
  }),
  details: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional parameter to retrieve path details. You can request additional details for the route: `street_name`,\n`time`, `distance`, `max_speed`, `toll`, `road_class`, `road_class_link`, `road_access`, `road_environment`, `lanes`, and `surface`. Read more about the usage of path details [here](https://discuss.graphhopper.com/t/2539).\n',
    }),
  ),
  elevation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If `true`, a third coordinate, the altitude, is included with all positions in the response.\nThis changes the format of the `points` and `snapped_waypoints` fields of the response, in both their\nencodings. Unless you switch off the `points_encoded` parameter, you need special code on the\nclient side that can handle three-dimensional coordinates.\nA request can fail if the vehicle profile does not support elevation. See the features object for every vehicle profile.\n',
  }),
  heading_penalty: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(120)))
    .annotate({
      description:
        'Time penalty in seconds for not obeying a specified heading. Requires `ch.disable=true`.\n',
    }),
  headings: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Favour a heading direction for a certain point. Specify either one heading for the start point or as many as there are points.\nIn this case headings are associated by their order to the specific points. Headings are given as north based clockwise angle between 0 and 360 degree.\nThis parameter also influences the tour generated with `algorithm=round_trip` and forces the initial direction.  Requires `ch.disable=true`.\n',
    }),
  ),
  instructions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If instructions should be calculated and returned\n',
  }),
  locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
    description:
      'The locale of the resulting turn instructions. E.g. `pt_PT` for Portuguese or `de` for German.\n',
  }),
  optimize: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))).annotate({
    description:
      'Normally, the calculated route will visit the points in the order you specified them.\nIf you have more than two points, you can set this parameter to `"true"` and the points may be re-ordered to minimize the total travel time.\nKeep in mind that the limits on the number of locations of the Route Optimization API applies, and the request costs more credits.\n',
  }),
  pass_through: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If `true`, u-turns are avoided at via-points with regard to the `heading_penalty`. Requires `ch.disable=true`.\n',
  }),
  point_hints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional parameter. Specifies a hint for each point in the `points` array to prefer a certain street for the closest location lookup. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
      jsonSchemaExamples: [['Lindenschmitstraße', 'Thalkirchener Str.']],
    }),
  ),
  points: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'The points for the route in an array of `[longitude,latitude]`. For instance, if you want to calculate a route from point A to B to C\nthen you specify `points: [ [A_longitude, A_latitude], [B_longitude, B_latitude], [C_longitude, C_latitude]]\n',
      jsonSchemaExamples: [
        [
          [11.539421, 48.118477],
          [11.559023, 48.12228],
        ],
      ],
    }),
  ),
  points_encoded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Allows changing the encoding of location data in the response. The default is polyline encoding, which is compact\nbut requires special client code to unpack. (We provide it in our JavaScript client library!)\nSet this parameter to `false` to switch the encoding to simple coordinate pairs like `[lon,lat]`, or `[lon,lat,elevation]`.\nSee the description of the response format for more information.\n',
  }),
  'round_trip.distance': Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(10000)))
    .annotate({
      description:
        'If `algorithm=round_trip`, this parameter configures approximative length of the resulting round trip. Requires `ch.disable=true`.\n',
    }),
  'round_trip.seed': Schema.optionalKey(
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
      .annotate({
        description:
          'If `algorithm=round_trip`, this sets the random seed. Change this to get a different tour for each value.\n',
      }),
  ),
  snap_preventions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional parameter to avoid snapping to a certain road class or road environment. Current supported values `motorway`, `trunk`, `ferry`, `tunnel`, `bridge` and `ford`',
      jsonSchemaExamples: [['motorway', 'ferry', 'tunnel']],
    }),
  ),
  vehicle: Schema.optionalKey(
    (() => {
      const M0 = VehicleProfileIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ jsonSchemaExamples: ['bike'] }),
  ),
  weighting: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('fastest'))).annotate({
    description:
      "Determines the way the ''best'' route is calculated. Default is `fastest`. Other options are `shortest` (e.g. for `vehicle=foot` or `bike`) and `short_fastest` which finds a reasonable balance between `shortest` and `fastest`. Requires `ch.disable=true`.\n",
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      calc_points: true,
      details: ['road_class', 'surface'],
      instructions: true,
      locale: 'en',
      point_hints: ['Lindenschmitstraße', 'Thalkirchener Str.'],
      points: [
        [11.539421, 48.118477],
        [11.559023, 48.12228],
      ],
      points_encoded: false,
      snap_preventions: ['motorway', 'ferry', 'tunnel'],
      vehicle: 'bike',
    },
  ],
})

export type RouteRequest = Schema.Schema.Type<typeof RouteRequestSchema>

export const RouteResponsePathSchema = Schema.Struct({
  ascend: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total ascent, in meters.\n' }),
  ),
  bbox: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'The bounding box of the route geometry. Format: `[minLon, minLat, maxLon, maxLat]`.\n',
    }),
  ),
  descend: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total descent, in meters.\n' }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Details, as requested with the `details` parameter. Consider the value `{"street_name": [[0,2,"Frankfurter Straße"],[2,6,"Zollweg"]]}`.\nIn this example, the route uses two streets: The first, Frankfurter Straße, is\nused between `points[0]` and `points[2]`, and the second, Zollweg, between `points[2]` and `points[6]`.\nSee [here](https://discuss.graphhopper.com/t/2539) for discussion.\n',
    }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total distance, in meters. To get this information for one 'leg' please read [this blog post](https://www.graphhopper.com/blog/2019/11/28/routing-api-using-path-details/).\n",
    }),
  ),
  instructions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        distance: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The distance for this instruction, in meters.\n',
          }),
        ),
        exit_number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'Only available for roundabout instructions (sign is 6). The count of exits at which the route leaves the roundabout.\n',
          }),
        ),
        interval: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
            description:
              'Two indices into `points`, referring to the beginning and the end of the segment of the route\nthis instruction refers to.\n',
          }),
        ),
        sign: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'A number which specifies the sign to show:\n\n| sign | description  |\n|---|---|\n|-98| an U-turn without the knowledge if it is a right or left U-turn |\n| -8| a left U-turn |\n| -7| keep left |\n| -6| **not yet used**: leave roundabout |\n| -3| turn sharp left |\n| -2| turn left |\n| -1| turn slight left |\n|  0| continue on street |\n|  1| turn slight right |\n|  2| turn right |\n|  3| turn sharp right |\n|  4| the finish instruction before the last point |\n|  5| the instruction before a via point |\n|  6| the instruction before entering a roundabout |\n|  7| keep right |\n|  8| a right U-turn |\n|  *| **For future compatibility** it is important that all clients are able to handle also unknown instruction sign numbers\n',
          }),
        ),
        street_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the street to turn onto in order to follow the route.\n',
          }),
        ),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A description what the user has to do in order to follow the route. The language depends on the locale parameter.\n',
          }),
        ),
        time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The duration for this instruction, in milliseconds.\n',
          }),
        ),
        turn_angle: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Only available for roundabout instructions (sign is 6). The radian of the route within the roundabout `0 < r < 2*PI` for clockwise and\n`-2*PI < r < 0` for counterclockwise turns.\n',
          }),
        ),
      }),
    ).annotate({
      description:
        'The instructions for this route. This feature is under active development, and our instructions can sometimes be misleading,\nso be mindful when using them for navigation.\n',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The geometry of the route. The format depends on the value of `points_encoded`.\n',
    }).check(
      Schema.makeFilter((input) =>
        Schema.is(Schema.Union([EncodedLineStringSchema, LineStringSchema]))(input),
      ),
    ),
  ),
  points_encoded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the `points` and `snapped_waypoints` fields are polyline-encoded strings rather than JSON arrays\nof coordinates. See the field description for more information on the two formats.\n',
    }),
  ),
  points_order: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'An array of indices (zero-based), specifiying the order in which the input points are visited.\nOnly present if the `optimize` parameter was used.\n',
    }),
  ),
  snapped_waypoints: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The snapped input points. The format depends on the value of `points_encoded`.\n',
    }).check(
      Schema.makeFilter((input) =>
        Schema.is(Schema.Union([EncodedLineStringSchema, LineStringSchema]))(input),
      ),
    ),
  ),
  time: Schema.optionalKey(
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
      .annotate({
        description:
          "The total travel time, in milliseconds. To get this information for one 'leg' please read [this blog post](https://www.graphhopper.com/blog/2019/11/28/routing-api-using-path-details/).\n",
      }),
  ),
})

export type RouteResponsePath = Schema.Schema.Type<typeof RouteResponsePathSchema>

export const RouteResponseSchema = Schema.Struct({
  info: Schema.optionalKey(ResponseInfoSchema),
  paths: Schema.optionalKey(Schema.Array(RouteResponsePathSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      hints: { 'visited_nodes.average': 58, 'visited_nodes.sum': 58 },
      info: { copyrights: ['GraphHopper', 'OpenStreetMap contributors'], took: 2 },
      paths: [
        {
          ascend: 6.3294677734375,
          bbox: [11.539424, 48.118343, 11.558901, 48.122364],
          descend: 25.0579833984375,
          details: {},
          distance: 1791.011,
          instructions: [
            {
              distance: 672.954,
              heading: 89.04,
              interval: [0, 6],
              sign: 0,
              street_name: 'Lindenschmitstraße',
              text: 'Continue onto Lindenschmitstraße',
              time: 144703,
            },
            {
              distance: 107.145,
              interval: [6, 7],
              sign: -2,
              street_name: '',
              text: 'Turn left',
              time: 22675,
            },
            {
              distance: 140.169,
              interval: [7, 10],
              sign: 2,
              street_name: 'Oberländerstraße',
              text: 'Turn right onto Oberländerstraße',
              time: 28032,
            },
            {
              distance: 360.232,
              interval: [10, 18],
              sign: 1,
              street_name: '',
              text: 'Turn slight right',
              time: 72677,
            },
            {
              distance: 177.621,
              interval: [18, 20],
              sign: 2,
              street_name: 'Thalkirchner Straße',
              text: 'Turn right onto Thalkirchner Straße',
              time: 35524,
            },
            {
              distance: 332.89,
              interval: [20, 24],
              sign: -2,
              street_name: 'Thalkirchner Straße',
              text: 'Turn left onto Thalkirchner Straße',
              time: 67351,
            },
            {
              distance: 0,
              interval: [24, 24],
              last_heading: 45.67046584987792,
              sign: 4,
              street_name: '',
              text: 'Arrive at destination',
              time: 0,
            },
          ],
          legs: [],
          points: {
            coordinates: [
              [11.539424, 48.118352],
              [11.540387, 48.118368],
              [11.54061, 48.118356],
              [11.541941, 48.118409],
              [11.543696, 48.118344],
              [11.547167, 48.118343],
              [11.548478, 48.118366],
              [11.548487, 48.119329],
              [11.548807, 48.119328],
              [11.549408, 48.119366],
              [11.550349, 48.119508],
              [11.550441, 48.119473],
              [11.551109, 48.119467],
              [11.551553, 48.119445],
              [11.551748, 48.119398],
              [11.552087, 48.119475],
              [11.552236, 48.119542],
              [11.552353, 48.119635],
              [11.553853, 48.121136],
              [11.555448, 48.12039],
              [11.555797, 48.120206],
              [11.55632, 48.120592],
              [11.556716, 48.120919],
              [11.557326, 48.121345],
              [11.558901, 48.122364],
            ],
            type: 'LineString',
          },
          points_encoded: false,
          snapped_waypoints: {
            coordinates: [
              [11.539424, 48.118352],
              [11.558901, 48.122364],
            ],
            type: 'LineString',
          },
          time: 370962,
          transfers: 0,
          weight: 307.852443,
        },
      ],
    },
  ],
})

export type RouteResponse = Schema.Schema.Type<typeof RouteResponseSchema>

export const SymmetricalMatrixRequestSchema = Schema.Struct({
  curbsides: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional parameter. It specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. You need to specify this parameter for either none or all points. Only supported for motor vehicles and OpenStreetMap.',
    }),
  ),
  fail_fast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Specifies whether or not the matrix calculation should return with an error as soon as possible in case some points cannot be found or some points are not connected. If set to `false` the time/weight/distance matrix will be calculated for all valid points and contain the `null` value for all entries that could not be calculated. The `hint` field of the response will also contain additional information about what went wrong (see its documentation).',
  }),
  out_arrays: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies which matrices should be included in the response. Specify one or more of the following options `weights`, `times`, `distances`. The units of the entries of `distances` are meters, of `times` are seconds and of `weights` is arbitrary and it can differ for different vehicles or versions of this API.',
    }),
  ),
  point_hints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional parameter. Specifies a hint for each point in the `points` array to prefer a certain street for the closest location lookup. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        'Specify multiple points for which the weight-, route-, time- or distance-matrix should be calculated as follows: `[longitude,latitude]`. In this case the origins are identical to the destinations. Thus, if there are N points, NxN entries are calculated. The order of the point parameter is important. Specify at least three points. Cannot be used together with `from_point` or `to_point.`.',
    }),
  ),
  snap_preventions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional parameter to avoid snapping to a certain road class or road environment. Current supported values `motorway`, `trunk`, `ferry`, `tunnel`, `bridge` and `ford`',
    }),
  ),
  turn_costs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Specifies if turn restrictions should be considered. Enabling this option increases the matrix computation time. Only supported for motor vehicles and OpenStreetMap.',
  }),
  vehicle: Schema.optionalKey(
    (() => {
      const M0 = VehicleProfileIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      out_arrays: ['weights', 'times', 'distances'],
      point_hints: ['Copenhagen Street', 'Richmond Avenue', 'White Lion Street'],
      points: [
        [-0.11379003524780275, 51.53664617804063],
        [-0.10866165161132814, 51.538621486960956],
        [-0.11059284210205078, 51.53245503603458],
      ],
      vehicle: 'car',
    },
  ],
})

export type SymmetricalMatrixRequest = Schema.Schema.Type<typeof SymmetricalMatrixRequestSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const postClusterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClusterRequestSchema),
  response: Schema.toStandardSchemaV1(ClusterResponseSchema),
})

export const postClusterCalculateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClusterRequestSchema),
  response: Schema.toStandardSchemaV1(JobIdSchema),
})

export const getClusterSolutionJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  response: Schema.toStandardSchemaV1(ClusterResponseSchema),
})

export const getGeocodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      reverse: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      debug: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      point: Schema.optionalKey(Schema.String),
      provider: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GeocodingResponseSchema),
})

export const getIsochroneHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      time_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(600))),
      distance_limit: Schema.optionalKey(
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
      vehicle: Schema.Literals([
        'car',
        'bike',
        'foot',
        'hike',
        'mtb',
        'racingbike',
        'scooter',
        'truck',
        'small_truck',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('car'))),
      buckets: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      reverse_flow: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      weighting: Schema.Literals(['fastest', 'shortest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fastest')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IsochroneResponseSchema),
})

export const postMatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      gps_accuracy: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      vehicle: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RouteResponseSchema),
})

export const getMatrixHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      from_point: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      to_point: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      point_hint: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      from_point_hint: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      to_point_hint: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      snap_prevention: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      curbside: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
        ),
      ),
      from_curbside: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
        ),
      ),
      to_curbside: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
        ),
      ),
      out_array: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      vehicle: Schema.Literals([
        'car',
        'bike',
        'foot',
        'hike',
        'mtb',
        'racingbike',
        'scooter',
        'truck',
        'small_truck',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('car'))),
      fail_fast: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      turn_costs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MatrixResponseSchema),
})

export const postMatrixHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
  ),
  response: Schema.toStandardSchemaV1(MatrixResponseSchema),
})

export const postMatrixCalculateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
  ),
  response: Schema.toStandardSchemaV1(JobIdSchema),
})

export const getMatrixSolutionJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  response: Schema.toStandardSchemaV1(MatrixResponseSchema),
})

export const getRouteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      point_hint: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      snap_prevention: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      vehicle: Schema.Literals([
        'car',
        'bike',
        'foot',
        'hike',
        'mtb',
        'racingbike',
        'scooter',
        'truck',
        'small_truck',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('car'))),
      curbside: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
        ),
      ),
      turn_costs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      elevation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      details: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      optimize: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
      instructions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      calc_points: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      debug: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      points_encoded: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'ch.disable': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      weighting: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('fastest'))),
      heading: Schema.optionalKey(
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
      heading_penalty: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
      pass_through: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      block_area: Schema.optionalKey(Schema.String),
      avoid: Schema.optionalKey(Schema.String),
      algorithm: Schema.optionalKey(Schema.Literals(['round_trip', 'alternative_route'])),
      'round_trip.distance': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
      'round_trip.seed': Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      'alternative_route.max_paths': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      'alternative_route.max_weight_factor': Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1.4))),
      'alternative_route.max_share_factor': Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0.6))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RouteResponseSchema),
})

export const postRouteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RouteRequestSchema),
  response: Schema.toStandardSchemaV1(RouteResponseSchema),
})

export const getRouteInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InfoResponseSchema),
})

export const postVrpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const postVrpOptimizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestSchema),
  response: Schema.toStandardSchemaV1(JobIdSchema),
})

export const getVrpSolutionJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})
