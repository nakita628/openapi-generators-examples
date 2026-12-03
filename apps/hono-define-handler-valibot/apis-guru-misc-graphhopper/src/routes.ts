import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SnappedWaypointSchema = v.pipe(
  v.partial(
    v.object({
      lat: v.pipe(
        v.number(),
        v.description('Latitude of location.'),
        v.metadata({ examples: [51.512665] }),
      ),
      lon: v.pipe(
        v.number(),
        v.description('Longitude of location.'),
        v.metadata({ examples: [-0.092869] }),
      ),
    }),
  ),
  v.description(
    'Access point to the (road)network. It is only available if `return_snapped_waypoints` is true (be default it is false).',
  ),
)

export type SnappedWaypoint = v.InferOutput<typeof SnappedWaypointSchema>

export const ResponseAddressSchema = v.pipe(
  v.partial(
    v.object({
      lat: v.pipe(
        v.number(),
        v.description('Latitude of location.'),
        v.metadata({ examples: [51.512665] }),
      ),
      location_id: v.pipe(
        v.string(),
        v.description('Specifies the id of the location.'),
        v.metadata({ examples: ['550e8400-e29b-11d4-a716-446655440000'] }),
      ),
      lon: v.pipe(
        v.number(),
        v.description('Longitude of location.'),
        v.metadata({ examples: [-0.092869] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of location.'),
        v.metadata({ examples: ['Queens Victoria Street 70, Second Floor, Flat 245'] }),
      ),
      snapped_waypoint: SnappedWaypointSchema,
      street_hint: v.pipe(
        v.string(),
        v.description(
          'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
        ),
        v.metadata({ examples: ['Queens Victoria Street 70'] }),
      ),
    }),
  ),
  v.description('Address of activity'),
)

export type ResponseAddress = v.InferOutput<typeof ResponseAddressSchema>

export const ActivitySchema = v.partial(
  v.object({
    address: ResponseAddressSchema,
    arr_date_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Arrival date time with offset like this 1970-01-01T01:00+01:00. If you do not use time-dependent optimization, this is `null`.',
      ),
    ),
    arr_time: v.pipe(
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
      v.description(
        'Arrival time at this activity in seconds. If type is `start`, this is not available (since it makes no sense to have `arr_time` at start). However, `end_time` is available and actually means \\"departure time\\" at start location. It is important to note that `arr_time` does not necessarily mean \\"start of underlying activity\\", it solely means arrival time at activity location. If this activity has no time windows and if there are no further preparation times, `arr_time` is equal to activity start time.',
      ),
    ),
    distance: v.pipe(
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
      v.description('cumulated distance from start to this activity in m'),
    ),
    driving_time: v.pipe(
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
      v.description('cumulated driving time from start to this driver activity in seconds'),
    ),
    end_date_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'End date time with offset like this 1970-01-01T01:00+01:00. If you do not use time-dependent optimization, this is `null`.',
      ),
    ),
    end_time: v.pipe(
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
      v.description(
        'End time of and thus departure time at this activity. If type is `end`, this is not available (since it makes no sense to have an `end_time` at end) `end_time` at each activity is equal to the departure time at the activity location.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Id referring to the underlying service or shipment, i.e. the shipment or service this activity belongs to',
      ),
    ),
    load_after: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('dimension value'),
        ),
      ),
      v.description('Array with size/capacity dimensions after this activity'),
    ),
    load_before: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('dimension value'),
        ),
      ),
      v.description('Array with size/capacity dimensions before this activity'),
    ),
    location_id: v.pipe(v.string(), v.description('Id that refers to address')),
    preparation_time: v.pipe(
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
      v.description('preparation time at this activity in seconds'),
    ),
    type: v.pipe(
      v.picklist([
        'start',
        'end',
        'service',
        'pickupShipment',
        'deliverShipment',
        'pickup',
        'delivery',
        'break',
      ]),
      v.description('type of activity'),
    ),
    waiting_time: v.pipe(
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
      v.description(
        'Waiting time at this activity in seconds. A waiting time can occur if the activity has at least one time window. If `arr_time` < `time_window.earliest` a waiting time of `time_window_earliest` - `arr_time` occurs.',
      ),
    ),
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const AddressSchema = v.object({
  curbside: v.pipe(
    v.optional(v.picklist(['right', 'left', 'any']), 'any'),
    v.description(
      'Optional parameter. Specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. Only supported for motor vehicles and OpenStreetMap.',
    ),
    v.metadata({
      examples: [
        'If you would like to arrive at this address without having to cross the street use `curbside=right/left` for countries with right/left-hand driving. Using `curbside=any` is the same as not specifying this parameter at all.',
      ],
    }),
  ),
  lat: v.pipe(
    v.number(),
    v.description('Latitude of location.'),
    v.metadata({ examples: [51.512665] }),
  ),
  location_id: v.pipe(
    v.string(),
    v.description('Specifies the id of the location.'),
    v.metadata({ examples: ['550e8400-e29b-11d4-a716-446655440000'] }),
  ),
  lon: v.pipe(
    v.number(),
    v.description('Longitude of location.'),
    v.metadata({ examples: [-0.092869] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of location.'),
      v.metadata({ examples: ['Queens Victoria Street 70, Second Floor, Flat 245'] }),
    ),
  ),
  street_hint: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
      ),
      v.metadata({ examples: ['Queens Victoria Street 70'] }),
    ),
  ),
})

export type Address = v.InferOutput<typeof AddressSchema>

export const AlgorithmSchema = v.pipe(
  v.partial(
    v.object({
      objective: v.picklist(['transport_time', 'completion_time']),
      problem_type: v.picklist(['min', 'min-max']),
    }),
  ),
  v.description('Use `objectives` instead.'),
  v.metadata({ deprecated: true }),
)

export type Algorithm = v.InferOutput<typeof AlgorithmSchema>

export const ErrorMessageSchema = v.partial(
  v.object({
    details: v.pipe(
      v.string(),
      v.description('Details'),
      v.metadata({ examples: ['class java.lang.IllegalArgumentException'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('error message'),
      v.metadata({
        examples: [
          'unsupported json property [vehiles]. allowed properties: [vehicles, vehicle_types, services, shipments, relations, algorithm, objectives, cost_matrices, configuration]',
        ],
      }),
    ),
  }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const BadRequestSchema = v.object({
  hints: v.optional(
    v.pipe(v.array(ErrorMessageSchema), v.description('Optional error information.')),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description('Short error message'),
      v.metadata({ examples: ['Bad Request'] }),
    ),
  ),
  status: v.pipe(
    v.optional(v.string(), 'finished'),
    v.description('status'),
    v.metadata({ examples: ['finished'] }),
  ),
})

export type BadRequest = v.InferOutput<typeof BadRequestSchema>

export const ClusterSchema = v.partial(
  v.object({
    ids: v.pipe(
      v.array(v.string()),
      v.description('Array of customer ids assigned to this specific cluster'),
      v.metadata({ examples: [['GraphHopper GmbH']] }),
    ),
    quantity: v.pipe(v.number(), v.description('Cluster size'), v.metadata({ examples: [40] })),
  }),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const ClusterConfigurationClusteringSchema = v.partial(
  v.object({
    max_quantity: v.pipe(
      v.number(),
      v.description('Specifies max. quantity in a cluster'),
      v.metadata({ examples: [50] }),
    ),
    min_quantity: v.pipe(
      v.number(),
      v.description('Specifies min. quantity in a cluster'),
      v.metadata({ examples: [30] }),
    ),
    num_clusters: v.pipe(
      v.number(),
      v.description('Specifies the number of clusters'),
      v.metadata({ examples: [10] }),
    ),
  }),
)

export type ClusterConfigurationClustering = v.InferOutput<
  typeof ClusterConfigurationClusteringSchema
>

export const ClusterConfigurationRoutingSchema = v.partial(
  v.object({
    cost_per_meter: v.pipe(
      v.number(),
      v.description('Cost per meter (travel distance)'),
      v.metadata({ examples: [0] }),
    ),
    cost_per_second: v.pipe(
      v.number(),
      v.description('Cost per second (travel time)'),
      v.metadata({ examples: [1] }),
    ),
    profile: v.pipe(
      v.string(),
      v.description(
        'The routing profile for which the travel times and distances should be calculated. Other profiles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap)',
      ),
      v.metadata({ examples: ['car'] }),
    ),
  }),
)

export type ClusterConfigurationRouting = v.InferOutput<typeof ClusterConfigurationRoutingSchema>

export const ClusterConfigurationSchema = v.object({
  clustering: v.optional(ClusterConfigurationClusteringSchema),
  response_type: v.pipe(
    v.optional(v.string(), 'json'),
    v.description('Specifies the response format. You can either choose `geojson` or `json`.'),
    v.metadata({ examples: ['json'] }),
  ),
  routing: v.optional(ClusterConfigurationRoutingSchema),
})

export type ClusterConfiguration = v.InferOutput<typeof ClusterConfigurationSchema>

export const ClusterCustomerAddressSchema = v.partial(
  v.object({
    lat: v.pipe(v.number(), v.description('Latitude'), v.metadata({ examples: [48.118434] })),
    lon: v.pipe(v.number(), v.description('Longitude'), v.metadata({ examples: [11.53941] })),
    street_hint: v.pipe(
      v.string(),
      v.description(
        'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
      ),
      v.metadata({ examples: ['Lindenschmitstraße 52'] }),
    ),
  }),
)

export type ClusterCustomerAddress = v.InferOutput<typeof ClusterCustomerAddressSchema>

export const ClusterCustomerSchema = v.partial(
  v.object({
    address: ClusterCustomerAddressSchema,
    id: v.pipe(
      v.string(),
      v.description('id of customer'),
      v.metadata({ examples: ['GraphHopper GmbH'] }),
    ),
    quantity: v.pipe(
      v.number(),
      v.description('demand of customer'),
      v.metadata({ examples: [10] }),
    ),
  }),
)

export type ClusterCustomer = v.InferOutput<typeof ClusterCustomerSchema>

export const ClusterRequestSchema = v.partial(
  v.object({
    configuration: ClusterConfigurationSchema,
    customers: v.array(ClusterCustomerSchema),
  }),
)

export type ClusterRequest = v.InferOutput<typeof ClusterRequestSchema>

export const ClusterResponseSchema = v.partial(
  v.object({
    clusters: v.array(ClusterSchema),
    copyrights: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['GraphHopper', 'OpenStreetMap contributors']] }),
    ),
    processing_time: v.pipe(v.number(), v.metadata({ examples: [4900] })),
    status: v.pipe(
      v.picklist(['waiting_in_queue', 'processing', 'finished']),
      v.description('Indicates the current status of the job'),
      v.metadata({ examples: ['finished'] }),
    ),
    waiting_time_in_queue: v.number(),
  }),
)

export type ClusterResponse = v.InferOutput<typeof ClusterResponseSchema>

export const RoutingSchema = v.pipe(
  v.object({
    calc_points: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'It lets you specify whether the API should provide you with route geometries for vehicle routes or not. Thus, you do not need to do extra routing to get the polyline for each route.',
      ),
    ),
    consider_traffic: v.pipe(
      v.optional(v.boolean(), false),
      v.description('indicates whether historical traffic information should be considered'),
    ),
    curbside_strictness: v.pipe(
      v.optional(v.picklist(['ignore', 'soft', 'strict']), 'soft'),
      v.description(
        'In some cases curbside constraints cannot be fulfilled. For example in one-way streets you cannot arrive at a building that is on the left side of the street such that the building is to the right of you (unless you drove the one-way street the wrong/illegal way). You can set the `curbside_strictness` to `soft` to ignore the curbside constraint in such cases or set it to `strict` to get an error response instead. You can also set it to `ignore` to ignore all curbside constraints (this is useful to compare the results with and without constraints without modifying every single address).',
      ),
    ),
    fail_fast: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'indicates whether matrix calculation should fail fast when points cannot be connected',
      ),
    ),
    network_data_provider: v.pipe(
      v.optional(v.picklist(['openstreetmap', 'tomtom']), 'openstreetmap'),
      v.description(
        'specifies the data provider, read more about it [here](#section/Map-Data-and-Routing-Profiles).',
      ),
    ),
    return_snapped_waypoints: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Indicates whether a solution includes snapped waypoints. In contrary to the address coordinate a snapped waypoint is the access point to the (road) network.',
      ),
    ),
    snap_preventions: v.optional(
      v.pipe(
        v.array(v.picklist(['motorway', 'trunk', 'bridge', 'ford', 'tunnel', 'ferry'])),
        v.description(
          'Prevents snapping locations to road links of specified road types, e.g. to motorway.',
        ),
        v.metadata({ examples: [['motorway', 'trunk', 'bridge', 'tunnel', 'ferry']] }),
      ),
    ),
  }),
  v.description('This contains all routing specific configurations.'),
)

export type Routing = v.InferOutput<typeof RoutingSchema>

export const ConfigurationSchema = v.pipe(
  v.partial(v.object({ routing: RoutingSchema })),
  v.description(
    'Specifies general configurations that are taken into account when solving the vehicle routing problem.',
  ),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const CostMatrixSchema = v.partial(
  v.object({
    data: v.pipe(
      v.partial(
        v.object({
          distances: v.pipe(v.array(v.array(v.number())), v.minLength(1)),
          info: v.pipe(
            v.partial(v.object({ copyrights: v.array(v.string()), took: v.number() })),
            v.description('Additional information for your request'),
          ),
          times: v.pipe(
            v.array(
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
            ),
            v.minLength(1),
          ),
        }),
      ),
      v.description('JSON data of matrix response'),
    ),
    location_ids: v.array(v.string()),
    profile: v.pipe(v.string(), v.description('vehicle profile or empty if catch all fallback')),
    type: v.pipe(
      v.picklist(['default', 'google']),
      v.description('type of cost matrix, currently default or google are supported'),
    ),
  }),
)

export type CostMatrix = v.InferOutput<typeof CostMatrixSchema>

export const DetailSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Reason code\n\nCode   |  Reason\n:------|:---------\n1 | cannot serve required skill\n2 | cannot be visited within time window\n3 | does not fit into any vehicle due to capacity\n4 | cannot be assigned due to max distance constraint of vehicles\n21 | could not be assigned due to relation constraint\n22 | could not be assigned due to allowed vehicle constraint\n23 | could not be assigned due to max-time-in-vehicle constraint\n24 | driver does not need a break\n25 | could not be assigned due to disallowed vehicle constraint\n26 | could not be assigned due to max drive time constraint\n27 | could not be assigned due to max job constraint\n28 | could not be assigned due to max activity constraint\n50 | underlying location cannot be accessed over road network by at least one vehicle\n',
      ),
    ),
    id: v.pipe(v.string(), v.description('Id of unassigned service/shipment')),
    reason: v.pipe(v.string(), v.description('Human readable reason as listed above')),
  }),
)

export type Detail = v.InferOutput<typeof DetailSchema>

export const DriveTimeBreakSchema = v.object({
  duration: v.pipe(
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
    v.description('Specifies the duration of the break in seconds.'),
    v.metadata({ examples: [2700] }),
  ),
  initial_driving_time: v.optional(
    v.pipe(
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
      v.description(
        'Specifies the initial (current) driving time of a driver to allow dynamic adaptations in seconds.',
      ),
      v.metadata({ examples: [3600] }),
    ),
  ),
  max_driving_time: v.pipe(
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
    v.description('Specifies the max driving time (in a row) without break in seconds.'),
    v.metadata({ examples: [14400] }),
  ),
  possible_split: v.optional(
    v.pipe(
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
      v.description(
        'Array specifying how a break duration (in seconds) can be split into several smaller breaks',
      ),
      v.metadata({ examples: [[900, 1800]] }),
    ),
  ),
})

export type DriveTimeBreak = v.InferOutput<typeof DriveTimeBreakSchema>

export const EncodedLineStringSchema = v.pipe(
  v.string(),
  v.description(
    "A polyline-encoded list of positions. You'll need to decode this string in client code. We provide open source code in [Java](https://github.com/graphhopper/graphhopper/blob/e649aaed8d3f4378bf2d8889bbbc2318261eabb2/web-api/src/main/java/com/graphhopper/http/WebHelper.java#L54) and [JavaScript](https://github.com/graphhopper/directions-api-js-client/blob/cf43d1a5bc93a3e8007a44fcfc551117e4fa49bc/src/GHUtil.js#L27).",
  ),
)

export type EncodedLineString = v.InferOutput<typeof EncodedLineStringSchema>

export const GHErrorSchema = v.partial(
  v.object({
    hints: v.pipe(
      v.array(v.partial(v.object({ message: v.string() }))),
      v.description('Optional error information.'),
    ),
    message: v.string(),
  }),
)

export type GHError = v.InferOutput<typeof GHErrorSchema>

export const GeocodingPointSchema = v.partial(
  v.object({
    lat: v.pipe(v.number(), v.description('Latitude')),
    lng: v.pipe(v.number(), v.description('Longitude')),
  }),
)

export type GeocodingPoint = v.InferOutput<typeof GeocodingPointSchema>

export const GeocodingLocationSchema = v.partial(
  v.object({
    city: v.pipe(v.string(), v.description('The city of the address')),
    country: v.pipe(v.string(), v.description('The country of the address')),
    housenumber: v.pipe(v.string(), v.description('The housenumber of the address')),
    name: v.pipe(
      v.string(),
      v.description('The name of the entity. Can be a boundary, POI, address, etc'),
    ),
    osm_id: v.pipe(v.string(), v.description('The OSM ID of the entity')),
    osm_key: v.pipe(v.string(), v.description('The OSM key of the entity')),
    osm_type: v.pipe(v.string(), v.description('N = node, R = relation, W = way')),
    point: GeocodingPointSchema,
    postcode: v.pipe(v.string(), v.description('The postcode of the address')),
    state: v.pipe(v.string(), v.description('The state of the address')),
    street: v.pipe(v.string(), v.description('The street of the address')),
  }),
)

export type GeocodingLocation = v.InferOutput<typeof GeocodingLocationSchema>

export const GeocodingResponseSchema = v.pipe(
  v.partial(
    v.object({
      hits: v.array(GeocodingLocationSchema),
      took: v.pipe(v.number(), v.description('in ms')),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type GeocodingResponse = v.InferOutput<typeof GeocodingResponseSchema>

export const GroupRelationSchema = v.object({
  groups: v.pipe(
    v.array(v.pipe(v.string(), v.description('group of services or shipments'))),
    v.description('An array of groups that should be related'),
    v.metadata({ examples: [['group-A', 'group-B']] }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'Specifies the type of relation. It must be either of type `in_sequence` or `in_direct_sequence`.\n',
    ),
    v.metadata({ examples: ['in_direct_sequence'] }),
  ),
})

export type GroupRelation = v.InferOutput<typeof GroupRelationSchema>

export const InfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      bbox: v.pipe(
        v.string(),
        v.description(
          'The bounding box of the geographical area covered by this GraphHopper instance. Format: `"minLon,minLat,maxLon,maxLat"\n',
        ),
      ),
      features: v.pipe(
        v.object({}),
        v.description('The supported features, such as elevation, per vehicle profile.\n'),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'The version of the GraphHopper server that provided this response. This is not related to the API version.\n',
        ),
      ),
    }),
  ),
  v.description('Information about the server and the geographical area that it covers.'),
  v.metadata({
    examples: [
      {
        bbox: [13.072624, 52.333508, 13.763972, 52.679616],
        build_date: '2014-02-21T16:52',
        features: { car: { elevation: false }, foot: { elevation: true } },
        version: '0.4',
      },
    ],
  }),
)

export type InfoResponse = v.InferOutput<typeof InfoResponseSchema>

export const InternalErrorMessageSchema = v.object({
  code: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      500,
    ),
    v.metadata({ examples: [500] }),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description('Details'),
      v.metadata({ examples: ['There has been an internal server error.'] }),
    ),
  ),
})

export type InternalErrorMessage = v.InferOutput<typeof InternalErrorMessageSchema>

export const PolygonSchema = v.partial(
  v.object({ coordinates: v.array(v.array(v.array(v.number()))), type: v.string() }),
)

export type Polygon = v.InferOutput<typeof PolygonSchema>

export const IsochroneResponsePolygonSchema = v.pipe(
  v.partial(
    v.object({
      geometry: PolygonSchema,
      properties: v.partial(
        v.object({
          bucket: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
      type: v.string(),
    }),
  ),
  v.description('A found path'),
)

export type IsochroneResponsePolygon = v.InferOutput<typeof IsochroneResponsePolygonSchema>

export const IsochroneResponseSchema = v.pipe(
  v.partial(
    v.object({
      copyrights: v.array(v.string()),
      polygons: v.pipe(
        v.array(IsochroneResponsePolygonSchema),
        v.description(
          'The list of polygons in GeoJson format. It can be used e.g. in the Leaflet framework:\n\n```\nL.geoJson(json.polygons).addTo(map)\n```\n\nThe number of polygon is identical to the specified buckets in the query. Every polygon contains the bucket number in the properties section of the GeoJson.\n',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type IsochroneResponse = v.InferOutput<typeof IsochroneResponseSchema>

export const JobIdSchema = v.partial(
  v.object({
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID. Unique id for your job/request with which you can fetch your solution'),
      v.metadata({ examples: ['44886560-b584-4da5-b245-768151dacd8f'] }),
    ),
  }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobRelationSchema = v.object({
  ids: v.pipe(
    v.array(v.string()),
    v.description(
      'Specifies an array of shipment and/or service ids that are in relation. If you deal with services then you need to use the id of your services in ids. To also consider sequences of the pickups and deliveries of your shipments, you need to use a special ID, i.e. use your shipment id plus the keyword `_pickup` or `_delivery`. If you want to place a service or shipment activity at the beginning of your route, use the special ID `start`. In turn, use `end` to place it at the end of the route.',
    ),
    v.metadata({ examples: [['pickup-1', 'pickup-2']] }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'Specifies the type of relation. It must be either of type `in_same_route`, `in_sequence` or `in_direct_sequence`.\n\n`in_same_route`: As the name suggest, it enforces the specified services or shipments to be in the same route. It can be specified as follows:\n\n```json\n{\n   "type": "in_same_route",\n   "ids": ["serv_i_id","serv_j_id"]\n}\n```\n\nThis enforces service i to be in the same route as service j no matter which vehicle will be employed. If a specific vehicle (driver) is required to conduct this, just add a `vehicle_id` like this:\n\n```\n{\n   "type": "in_same_route",\n   "ids": ["serv_i_id","serv_j_id"],\n   "vehicle_id": "vehicle1"\n}\n```\n\nThis not only enforce service i and j to be in the same route, but also makes sure that both services are in the route of `vehicle1`.\n\n*Tip*: This way initial loads and vehicle routes can be modelled. For example, if your vehicles are already on the road and new orders come in, then vehicles can still be rescheduled subject to the orders that have already been assigned to these vehicles.\n\n\n\n`in_sequence`: This relation type enforces n jobs to be in sequence. It can be specified as\n\n```json\n{\n   "type": "in_sequence",\n   "ids": ["serv_i_id","serv_j_id"]\n}\n```\n\nwhich means that service j need to be in the same route as service i AND it needs to occur somewhere after service i. As described above if a specific vehicle needs to conduct this, just add `vehicle_id`.\n\n\n`in_direct_sequence`: This enforces n services or shipments to be in direct sequence. It can be specified as\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["serv_i_id","serv_j_id","serv_k_id"]\n}\n```\n\nyielding service j to occur directly after service i, and service k to occur directly after service j i.e. in strong order. Again, a vehicle can be assigned a priority by adding a `vehicle_id` to the relation.\n\n\n*Special IDs*:\nIf you look at the previous example and you want service i to be the first in the route, use the special ID `start` as follows:\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["start","serv_i_id","serv_j_id","serv_k_id"]\n}\n```\n\nLatter enforces the direct sequence of i, j and k at the beginning of the route. If this sequence should be bound to the end of the route, use the special ID `end` like this:\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["serv_i_id","service_j_id","serv_k_id","end"]\n}\n```\n\nIf you deal with services then you need to use the \'id\' of your services in the field \'ids\'. To also consider sequences of the pickups and deliveries of your shipments, you need to use a special ID, i.e. use the shipment id plus the keyword `_pickup` or `_delivery`. For example, to ensure that the pickup and delivery of the shipment with the id \'my_shipment\' are direct neighbors, you need the following specification:\n\n```\n{\n   "type": "in_direct_sequence",\n   "ids": ["my_ship_pickup","my_ship_delivery"]\n}\n```\n\n',
    ),
    v.metadata({ examples: ['in_direct_sequence'] }),
  ),
  vehicle_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Id of pre-assigned vehicle, i.e. the vehicle id that is determined to conduct the services and shipments in this relation.',
      ),
      v.metadata({ examples: ['driver-Peter'] }),
    ),
  ),
})

export type JobRelation = v.InferOutput<typeof JobRelationSchema>

export const LineStringSchema = v.partial(
  v.object({
    coordinates: v.pipe(
      v.array(v.array(v.number())),
      v.description(
        'A list of coordinate pairs or triples, `[lon,lat]` or `[lon,lat,elevation]`.\n',
      ),
    ),
    type: v.string(),
  }),
)

export type LineString = v.InferOutput<typeof LineStringSchema>

export const VehicleProfileIdSchema = v.optional(
  v.picklist([
    'car',
    'bike',
    'foot',
    'hike',
    'mtb',
    'racingbike',
    'scooter',
    'truck',
    'small_truck',
  ]),
  'car',
)

export type VehicleProfileId = v.InferOutput<typeof VehicleProfileIdSchema>

export const MatrixRequestSchema = v.pipe(
  v.object({
    fail_fast: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies whether or not the matrix calculation should return with an error as soon as possible in case some points cannot be found or some points are not connected. If set to `false` the time/weight/distance matrix will be calculated for all valid points and contain the `null` value for all entries that could not be calculated. The `hint` field of the response will also contain additional information about what went wrong (see its documentation).',
      ),
    ),
    from_curbsides: v.optional(
      v.pipe(v.array(v.string()), v.description('See `curbsides`of symmetrical matrix')),
    ),
    from_point_hints: v.optional(
      v.pipe(v.array(v.string()), v.description('See `point_hints`of symmetrical matrix')),
    ),
    from_points: v.optional(
      v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'The starting points for the routes in an array of `[longitude,latitude]`. For instance, if you want to calculate three routes from point A such as A->1, A->2, A->3 then you have one `from_point` parameter and three `to_point` parameters.',
        ),
      ),
    ),
    out_arrays: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies which matrices should be included in the response. Specify one or more of the following options `weights`, `times`, `distances`. The units of the entries of `distances` are meters, of `times` are seconds and of `weights` is arbitrary and it can differ for different vehicles or versions of this API.',
        ),
      ),
    ),
    snap_preventions: v.optional(
      v.pipe(v.array(v.string()), v.description('See `snap_preventions` of symmetrical matrix')),
    ),
    to_curbsides: v.optional(
      v.pipe(v.array(v.string()), v.description('See `curbsides`of symmetrical matrix')),
    ),
    to_point_hints: v.optional(
      v.pipe(v.array(v.string()), v.description('See `point_hints`of symmetrical matrix')),
    ),
    to_points: v.optional(
      v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'The destination points for the routes in an array of `[longitude,latitude]`.',
        ),
      ),
    ),
    turn_costs: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies if turn restrictions should be considered. Enabling this option increases the matrix computation time. Only supported for motor vehicles and OpenStreetMap.',
      ),
    ),
    vehicle: v.optional(
      v.intersect([
        VehicleProfileIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type MatrixRequest = v.InferOutput<typeof MatrixRequestSchema>

export const ResponseInfoSchema = v.pipe(
  v.partial(
    v.object({
      copyrights: v.pipe(
        v.array(v.string()),
        v.description(
          'Attribution according to our documentation is necessary if no white-label option included.',
        ),
      ),
      took: v.number(),
    }),
  ),
  v.description('Additional information for your request'),
)

export type ResponseInfo = v.InferOutput<typeof ResponseInfoSchema>

export const MatrixResponseSchema = v.pipe(
  v.partial(
    v.object({
      distances: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'The distance matrix for the specified points in the same order as the time matrix. The distances are in meters. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
        ),
      ),
      hints: v.pipe(
        v.array(
          v.partial(
            v.object({
              details: v.pipe(v.string(), v.description('Details of this hint')),
              invalid_from_points: v.pipe(
                v.array(v.number()),
                v.description(
                  'Optional. An array of from_point indices of points that could not be found. Will only be added if `fail_fast=false` and some `from_point`s were not found.`',
                ),
              ),
              invalid_to_points: v.pipe(
                v.array(v.number()),
                v.description(
                  'Optional. An array of to_point indices of points that could not be found. Will only be added if `fail_fast=false` and some `to_point`s were not found.`',
                ),
              ),
              message: v.pipe(v.string(), v.description('Short description of this hint')),
              point_pairs: v.pipe(
                v.array(v.array(v.number())),
                v.description(
                  'Optional. An array of two-element arrays representing the from/to_point indices of points for which no connection could be found. Will only be added if `fail_fast=false` and some connections were not found.',
                ),
              ),
            }),
          ),
        ),
        v.description('Optional. Additional response data.'),
      ),
      info: ResponseInfoSchema,
      times: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'The time matrix for the specified points in the order [[from1->to1, from1->to2, ...], [from2->to1, from2->to2, ...], ...]. The times are in seconds. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
        ),
      ),
      weights: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'The weight matrix for the specified points in the same order as the time matrix. The weights for different vehicles can have a different unit but the weights array is perfectly suited as input for Vehicle Routing Problems as it is currently faster to calculate. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type MatrixResponse = v.InferOutput<typeof MatrixResponseSchema>

export const ObjectiveSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.picklist(['min', 'min-max']), 'min'),
      v.description(
        'Type of objective function, i.e. `min` or `min-max`.\n\n * `min`: Minimizes the objective value.\n * `min-max`: Minimizes the maximum objective value.\n\nFor instance, `min` -> `vehicles` minimizes the number of employed vehicles.\n`min` -> `completion_time` minimizes the sum of your vehicle routes\' completion time.\n\nIf you use, for example, `min-max` -> `completion_time`, it minimizes the maximum of your vehicle routes\' completion time, i.e. it minimizes the overall makespan.\nThis only makes sense if you have more than one vehicle. In case of one vehicle, switching from `min` to `min-max` should not have any impact.\nIf you have more than one vehicle, then the algorithm tries to constantly move stops from one vehicle to another such that\nthe completion time of longest vehicle route can be further reduced. For example, if you have one vehicle that takes 8 hours\nto serve all customers, adding another vehicle (and using `min-max`) might halve the time to serve all customers to 4 hours. However,\nthis usually comes with higher transport costs.\n\nIf you want to minimize `vehicles` first and, second, `completion_time`, you can also combine different objectives like this:\n\n```json\n"objectives" : [\n   {\n      "type": "min",\n      "value": "vehicles"\n   },\n   {\n      "type": "min",\n      "value": "completion_time"\n   }\n]\n```\n\nIf you want to balance activities or the number of stops among all employed drivers, you need to specify it as follows:\n\n```json\n"objectives" : [\n   {\n      "type": "min-max",\n      "value": "completion_time"\n   },\n   {\n      "type": "min-max",\n      "value": "activities"\n   }\n]\n```\n',
      ),
    ),
    value: v.pipe(
      v.optional(
        v.picklist(['completion_time', 'transport_time', 'vehicles', 'activities']),
        'transport_time',
      ),
      v.description(
        "The value of the objective function.\nThe objective value `transport_time` solely considers the time\nyour drivers spend on the road, i.e. transport time. In contrary to `transport_time`, `completion_time` also takes waiting times at customer sites into account.\nThe `completion_time` of a route is defined as the time from starting to ending the route,\ni.e. the route's transport time, the sum of waiting times plus the sum of activity durations.\nNote that choosing `transport_time` or `completion_time` only makes a difference if you specified time windows for your services/shipments since only in\nscenarios with time windows waiting times can occur.\nThe objective value `vehicles` can only be used along with `min` and minimizes vehicles.\n",
      ),
    ),
  }),
  v.metadata({ examples: [{ type: 'min', value: 'vehicles' }] }),
)

export type Objective = v.InferOutput<typeof ObjectiveSchema>

export const TimeWindowSchema = v.object({
  earliest: v.pipe(
    v.optional(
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
      0n,
    ),
    v.description(
      'Specifies the opening time of the time window in seconds, i.e. the earliest time the service can start.',
    ),
  ),
  latest: v.pipe(
    v.optional(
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
      9223372036854775808n,
    ),
    v.description(
      'Specifies the closing time of the time window in seconds, i.e. the latest time the service can start.',
    ),
  ),
})

export type TimeWindow = v.InferOutput<typeof TimeWindowSchema>

export const StopSchema = v.object({
  address: v.optional(
    v.pipe(AddressSchema, v.description('Specifies pickup or delivery address.')),
  ),
  duration: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(604800n),
      ),
      0n,
    ),
    v.description(
      'Specifies the duration of the pickup or delivery in seconds, e.g. how long it takes unload items at the customer site.',
    ),
    v.metadata({ examples: [1800] }),
  ),
  group: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Group this stop belongs to. See the group relation and [this post](https://discuss.graphhopper.com/t/4040) on how to utilize this.',
      ),
      v.metadata({ examples: ['ASAP'] }),
    ),
  ),
  preparation_time: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(604800n),
      ),
      0n,
    ),
    v.description(
      'Specifies the preparation time in seconds. It can be used to model parking lot search time since if you have 3 identical locations in a row, it only falls due once.',
    ),
    v.metadata({ examples: [300] }),
  ),
  time_windows: v.optional(
    v.pipe(
      v.array(TimeWindowSchema),
      v.description(
        'Specifies an array of time window objects (see time window object below). For example, if an item needs to be delivered between 7am and 10am then specify the array as follows: [ { "earliest": 25200, "latest" : 32400 } ] (starting the day from 0 in seconds).',
      ),
      v.metadata({
        examples: [
          [
            { earliest: 32400, latest: 36000 },
            { earliest: 50400, latest: 54000 },
          ],
        ],
      }),
    ),
  ),
})

export type Stop = v.InferOutput<typeof StopSchema>

export const PickupSchema = StopSchema

export type Pickup = v.InferOutput<typeof PickupSchema>

export const ServiceSchema = v.object({
  address: v.optional(AddressSchema),
  allowed_vehicles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Specifies an array of allowed vehicles, i.e. array of vehicle ids. For example, if this service can only be conducted EITHER by `technician_peter` OR `technician_stefan` specify this as follows: `["technician_peter","technician_stefan"]`.',
      ),
      v.metadata({ examples: [['technician_peter', 'technician_stefan']] }),
    ),
  ),
  disallowed_vehicles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Specifies an array of disallowed vehicles, i.e. array of vehicle ids.'),
      v.metadata({ examples: [['driver-A', 'driver-B']] }),
    ),
  ),
  duration: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(604800n),
      ),
      0n,
    ),
    v.description(
      'Specifies the duration of the service in seconds, i.e. how long it takes at the customer site.',
    ),
    v.metadata({ examples: [1800] }),
  ),
  group: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Group this service belongs to. See the group relation and [this post](https://discuss.graphhopper.com/t/4040) on how to utilize this.',
      ),
      v.metadata({ examples: ['group-A'] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'Specifies the id of the service. Ids need to be unique so there must not be two services/shipments with the same id.',
    ),
    v.metadata({ examples: ['7fe77504-7df8-4497-843c-02d70b6490ce'] }),
  ),
  max_time_in_vehicle: v.pipe(
    v.optional(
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
      9223372036854775808n,
    ),
    v.description(
      'Specifies the maximum time in seconds a delivery can stay in the vehicle. Currently, it only works with services of "type":"delivery".',
    ),
    v.metadata({ examples: [900] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Meaningful name for service, e.g. `"deliver pizza"`.'),
      v.metadata({ examples: ['delivery pizza'] }),
    ),
  ),
  preparation_time: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(604800n),
      ),
      0n,
    ),
    v.description(
      'Specifies the preparation time in seconds. It can be used to model parking lot search time since if you have 3 identical locations in a row, it only falls due once.',
    ),
    v.metadata({ examples: [300] }),
  ),
  priority: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 2),
    v.description(
      'Specifies the priority. Can be 1 = high priority to 10 = low priority. Often there are more services/shipments than the available vehicle fleet can handle. Then you can set priorities to differentiate high priority tasks from those that could be left unassigned. I.e. the lower the priority the earlier these tasks are omitted in the solution.',
    ),
    v.metadata({ examples: [1] }),
  ),
  required_skills: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Specifies an array of required skills, i.e. array of string (not case sensitive). For example, if this service needs to be conducted by a technician having a `drilling_machine` and a `screw_driver` then specify the array as follows: `["drilling_machine","screw_driver"]`. This means that the service can only be done by a vehicle (technician) that has the skills `drilling_machine` AND `screw_driver` in its skill array. Otherwise it remains unassigned.',
      ),
      v.metadata({ examples: [['drilling_machine', 'screw_driver']] }),
    ),
  ),
  size: v.pipe(
    v.optional(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      [0],
    ),
    v.description(
      'Size can have multiple dimensions and should be in line with the capacity dimension array of the vehicle type. For example, if the item that needs to be delivered has two size dimension, volume and weight, then specify it as follow [ 20, 5 ] assuming a volume of 20 and a weight of 5.',
    ),
    v.metadata({ examples: [[30, 5, 1]] }),
  ),
  time_windows: v.optional(
    v.pipe(
      v.array(TimeWindowSchema),
      v.description(
        'Specifies an array of time window objects (see time_window object below). Specify the time either with the recommended Unix time stamp (the number of seconds since 1970-01-01) or you can also count the seconds relative to Monday morning 00:00 and define the whole week in seconds. For example, Monday 9am is then represented by 9hour * 3600sec/hour = 32400. In turn, Wednesday 1pm corresponds to 2day * 24hour/day * 3600sec/hour + 1day * 13hour/day * 3600sec/hour = 219600. See this tutorial for more information.',
      ),
      v.metadata({
        examples: [
          [
            { earliest: 32400, latest: 36000 },
            { earliest: 50400, latest: 54000 },
          ],
        ],
      }),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['service', 'pickup', 'delivery']), 'service'),
    v.description(
      'Specifies type of service. This makes a difference if items are loaded or unloaded, i.e. if one of the size dimensions > 0. If it is specified as `service` or `pickup`, items are loaded and will stay in the vehicle for the rest of the route (and thus consumes capacity for the rest of the route). If it is a `delivery`, items are implicitly loaded at the beginning of the route and will stay in the route until delivery (and thus releases capacity for the rest of the route).',
    ),
    v.metadata({ examples: ['delivery'] }),
  ),
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const ShipmentSchema = v.object({
  allowed_vehicles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Specifies an array of allowed vehicles, i.e. array of vehicle ids. For example, if this shipment can only be conducted EITHER by "technician_peter" OR "technician_stefan" specify this as follows: ["technician_peter","technician_stefan"].',
      ),
      v.metadata({ examples: [['technician_peter', 'technician_stefan']] }),
    ),
  ),
  delivery: StopSchema,
  disallowed_vehicles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Specifies an array of disallowed vehicles, i.e. array of vehicle ids.'),
      v.metadata({ examples: [['driver-A', 'driver-B']] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'Specifies the id of the shipment. Ids need to be unique so there must not be two services/shipments with the same id.',
    ),
    v.metadata({ examples: ['7fe77504-7df8-4497-843c-02d70b6490ce'] }),
  ),
  max_time_in_vehicle: v.pipe(
    v.optional(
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
      9223372036854775808n,
    ),
    v.description('Specifies the maximum time in seconds a shipment can stay in the vehicle.'),
    v.metadata({ examples: [1800] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Meaningful name for shipment, e.g. "pickup and deliver pizza to Peter".'),
      v.metadata({ examples: ['pickup and deliver pizza to Peter'] }),
    ),
  ),
  pickup: StopSchema,
  priority: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 2),
    v.description(
      'Specifies the priority. Can be 1 = high priority to 10 = low priority. Often there are more services/shipments than the available vehicle fleet can handle. Then you can set priorities to differentiate high priority tasks from those that could be left unassigned. I.e. the lower the priority the earlier these tasks are omitted in the solution.',
    ),
    v.metadata({ examples: [1] }),
  ),
  required_skills: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Specifies an array of required skills, i.e. array of string (not case sensitive). For example, if this shipment needs to be conducted by a technician having a `drilling_machine` and a `screw_driver` then specify the array as follows: `["drilling_machine","screw_driver"]`. This means that the service can only be done by a vehicle (technician) that has the skills `drilling_machine` AND `screw_driver` in its skill array. Otherwise it remains unassigned.',
      ),
      v.metadata({ examples: [['drilling_machine', 'screw_driver']] }),
    ),
  ),
  size: v.pipe(
    v.optional(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      [0],
    ),
    v.description(
      'Size can have multiple dimensions and should be in line with the capacity dimension array of the vehicle type. For example, if the item that needs to be delivered has two size dimension, volume and weight, then specify it as follow [ 20, 5 ] assuming a volume of 20 and a weight of 5.',
    ),
    v.metadata({ examples: [[3]] }),
  ),
})

export type Shipment = v.InferOutput<typeof ShipmentSchema>

export const VehicleTypeSchema = v.object({
  capacity: v.pipe(
    v.optional(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      [0],
    ),
    v.description(
      'Specifies an array of capacity dimension values which need to be int values. For example, if there are two dimensions such as volume and weight then it needs to be defined as [ 1000, 300 ] assuming a maximum volume of 1000 and a maximum weight of 300.',
    ),
    v.metadata({ examples: [[100, 500]] }),
  ),
  consider_traffic: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Specifies whether traffic should be considered. if "tomtom" is used and this is false, free flow travel times from "tomtom" are calculated. If this is true, historical traffic info are used. We do not yet have traffic data for "openstreetmap", thus, setting this true has no effect at all.',
    ),
  ),
  cost_per_activation: v.optional(
    v.pipe(
      v.number(),
      v.description(
        '**_BETA feature_**! Cost parameter vehicle activation, i.e. fixed costs per vehicle',
      ),
    ),
  ),
  cost_per_meter: v.optional(
    v.pipe(
      v.number(),
      v.description('**_BETA feature_**! Cost parameter per distance unit, here meter is used'),
    ),
  ),
  cost_per_second: v.optional(
    v.pipe(
      v.number(),
      v.description('**_BETA feature_**! Cost parameter per time unit, here second is used'),
    ),
  ),
  network_data_provider: v.pipe(
    v.optional(v.picklist(['openstreetmap', 'tomtom']), 'openstreetmap'),
    v.description(
      'Specifies the network data provider. Either use [`openstreetmap`](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) (default) or [`tomtom`](#section/Map-Data-and-Routing-Profiles/TomTom) (add-on required).',
    ),
  ),
  profile: v.optional(
    v.intersect([
      v.pipe(
        v.any(),
        v.description(
          'Specifies the vehicle profile of this type. The profile is used to determine the network, speed and other physical attributes to use for routing the vehicle.',
        ),
      ),
      VehicleProfileIdSchema,
    ]),
  ),
  service_time_factor: v.pipe(
    v.optional(v.number(), 1),
    v.description(
      'Specifies a service time factor for this vehicle type. If the vehicle/driver that uses this type is able to conduct the service as double as fast as it is determined in the corresponding service or shipment then set it to 0.5.',
    ),
  ),
  speed_factor: v.pipe(
    v.optional(v.number(), 1),
    v.description(
      'Specifies a speed factor for this vehicle type. If the vehicle that uses this type needs to be only half as fast as what is actually calculated with our routing engine then set the speed factor to 0.5.',
    ),
  ),
  type_id: v.pipe(
    v.string(),
    v.description(
      'Specifies the id of the vehicle type. If a vehicle needs to be of this type, it should refer to this with its type_id attribute.',
    ),
    v.metadata({ examples: ['my-own-type'] }),
  ),
})

export type VehicleType = v.InferOutput<typeof VehicleTypeSchema>

export const TimeWindowBreakSchema = v.object({
  duration: v.pipe(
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
    v.description('Specifies the duration of the break in seconds.'),
    v.metadata({ examples: [2700] }),
  ),
  earliest: v.pipe(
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
    v.description('Specifies the earliest start time of the break in seconds.'),
    v.metadata({ examples: [1550136467] }),
  ),
  latest: v.pipe(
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
    v.description('Specifies the latest start time of break in seconds.'),
    v.metadata({ examples: [1550148467] }),
  ),
})

export type TimeWindowBreak = v.InferOutput<typeof TimeWindowBreakSchema>

export const VehicleSchema = v.object({
  break: v.optional(v.union([TimeWindowBreakSchema, DriveTimeBreakSchema])),
  earliest_start: v.pipe(
    v.optional(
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
      0n,
    ),
    v.description(
      'Earliest start of vehicle in seconds. It is recommended to use the unix timestamp.',
    ),
  ),
  end_address: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'If this is omitted AND return_to_depot is true then the vehicle needs to return to its start_address.',
      ),
    ),
  ),
  latest_end: v.pipe(
    v.optional(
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
      9223372036854775808n,
    ),
    v.description(
      'Latest end of vehicle in seconds, i.e. the time the vehicle needs to be at its end location at latest.',
    ),
  ),
  max_activities: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specifies the maximum number of activities a vehicle can conduct.'),
      v.metadata({ examples: [24] }),
    ),
  ),
  max_distance: v.optional(
    v.pipe(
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
      v.description('Specifies the maximum distance (in meters) a vehicle can go.'),
      v.metadata({ examples: [400000] }),
    ),
  ),
  max_driving_time: v.optional(
    v.pipe(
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
      v.description(
        'Specifies the maximum drive time (in seconds) a vehicle/driver can go, i.e. the maximum time on the road (service and waiting times are not included here)',
      ),
      v.metadata({ examples: [28800] }),
    ),
  ),
  max_jobs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specifies the maximum number of jobs a vehicle can load.'),
      v.metadata({ examples: [12] }),
    ),
  ),
  min_jobs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specifies the minimum number of jobs a vehicle should load. This is a soft constraint, i.e. if it is not possible to fulfill “min_jobs”, we will still try to get as close as possible to this constraint.',
      ),
      v.metadata({ examples: [12] }),
    ),
  ),
  move_to_end_address: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether a vehicle should be moved even though it has not been assigned any jobs.',
      ),
    ),
  ),
  return_to_depot: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "If it is false, the algorithm decides where to end the vehicle route. It ends in one of your customers' locations. The end is chosen such that it contributes to the overall objective function, e.g. min transport_time. If it is true, you can either specify a specific end location (which is then regarded as end depot) or you can leave it and the driver returns to its start location.",
    ),
  ),
  skills: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Array of skills, i.e. array of string (not case sensitive).'),
      v.metadata({ examples: [['drilling_maschine', 'screw_driver']] }),
    ),
  ),
  start_address: AddressSchema,
  type_id: v.pipe(
    v.optional(v.string(), 'default-type'),
    v.description(
      'The type ID assigns a vehicle type to this vehicle. You can specify types in the array of vehicle types. If you omit the type ID, the default type is used. The default type is a `car` with a capacity of 0.',
    ),
    v.metadata({ examples: ['my-own-type'] }),
  ),
  vehicle_id: v.pipe(
    v.string(),
    v.description(
      'Specifies the ID of the vehicle. Ids must be unique, i.e. if there are two vehicles with the same ID, an error is returned.',
    ),
    v.metadata({ examples: ['vehicle-1'] }),
  ),
})

export type Vehicle = v.InferOutput<typeof VehicleSchema>

export const RequestSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: AlgorithmSchema,
      configuration: v.pipe(
        ConfigurationSchema,
        v.description('Specifies general configurations.'),
      ),
      cost_matrices: v.pipe(
        v.array(CostMatrixSchema),
        v.description('Specifies your own tranport time and distance matrices.'),
        v.metadata({
          examples: [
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
      objectives: v.pipe(
        v.array(ObjectiveSchema),
        v.description(
          'Specifies an objective function. The vehicle routing problem is solved in such a way that this objective function is minimized.',
        ),
        v.metadata({
          examples: [
            [
              { type: 'min', value: 'vehicles' },
              { type: 'min', value: 'completion_time' },
            ],
          ],
        }),
      ),
      relations: v.pipe(
        v.array(v.union([JobRelationSchema, GroupRelationSchema])),
        v.description('Defines additional relationships between orders.'),
      ),
      services: v.pipe(
        v.array(ServiceSchema),
        v.description(
          'Specifies the orders of the type "service". These are, for example, pick-ups, deliveries or other stops that are to be approached by the specified vehicles. Each of these orders contains only one location.',
        ),
      ),
      shipments: v.pipe(
        v.array(ShipmentSchema),
        v.description(
          'Specifies the available shipments. Each shipment contains a pickup and a delivery stop, which must be processed one after the other.',
        ),
      ),
      vehicle_types: v.pipe(
        v.array(VehicleTypeSchema),
        v.description(
          'Specifies the available vehicle types. These types can be assigned to vehicles.',
        ),
      ),
      vehicles: v.pipe(
        v.pipe(v.array(VehicleSchema), v.minLength(1)),
        v.description('Specifies the available vehicles.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const RoutePointSchema = v.partial(
  v.object({ coordinates: v.array(v.object({})), type: v.string() }),
)

export type RoutePoint = v.InferOutput<typeof RoutePointSchema>

export const RouteSchema = v.partial(
  v.object({
    activities: v.pipe(
      v.array(ActivitySchema),
      v.description('Array of activities'),
      v.metadata({
        examples: [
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
    completion_time: v.pipe(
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
      v.description('Completion time of route in seconds'),
      v.metadata({ examples: [1800] }),
    ),
    distance: v.pipe(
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
      v.description('Distance of route in meter'),
      v.metadata({ examples: [10000] }),
    ),
    points: v.pipe(
      v.array(RoutePointSchema),
      v.description('Array of route planning points'),
      v.metadata({
        examples: [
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
    preparation_time: v.pipe(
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
      v.description('Preparation time of route in seconds'),
    ),
    service_duration: v.pipe(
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
      v.description('Service duration of route in seconds'),
    ),
    transport_time: v.pipe(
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
      v.description('Transport time of route in seconds'),
      v.metadata({ examples: [1800] }),
    ),
    vehicle_id: v.pipe(
      v.string(),
      v.description('Id of vehicle that operates route'),
      v.metadata({ examples: ['driver-stefan'] }),
    ),
    waiting_time: v.pipe(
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
      v.description('Waiting time of route in seconds'),
    ),
  }),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const SolutionSchema = v.pipe(
  v.partial(
    v.object({
      completion_time: v.pipe(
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
        v.description(
          'Overall completion time in seconds, i.e. the sum of each routes/drivers operation time.',
        ),
        v.metadata({ examples: [12000] }),
      ),
      costs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ deprecated: true }),
      ),
      distance: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Overall distance travelled in meter, i.e. the sum of each route's transport distance",
        ),
        v.metadata({ examples: [1200] }),
      ),
      max_operation_time: v.pipe(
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
        v.description('Operation time of longest route in seconds.'),
        v.metadata({ examples: [4000] }),
      ),
      no_unassigned: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of jobs that could not be assigned to final solution.'),
        v.metadata({ examples: [1] }),
      ),
      no_vehicles: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of employed vehicles.'),
        v.metadata({ examples: [10] }),
      ),
      preparation_time: v.pipe(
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
        v.description('Overall preparation time in seconds.'),
      ),
      routes: v.pipe(v.array(RouteSchema), v.description('An array of routes')),
      service_duration: v.pipe(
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
        v.description('Overall service time in seconds.'),
        v.metadata({ examples: [1200] }),
      ),
      time: v.pipe(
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
        v.description('Use `transport_time` instead.'),
        v.metadata({ deprecated: true }),
      ),
      transport_time: v.pipe(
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
        v.description(
          "Overall time travelled in seconds, i.e. the sum of each route's transport time.",
        ),
        v.metadata({ examples: [12000] }),
      ),
      unassigned: v.partial(
        v.object({
          breaks: v.pipe(
            v.array(v.pipe(v.string(), v.description('Id of unassigned breaks'))),
            v.description('An array of ids of unassigned breaks'),
          ),
          details: v.pipe(
            v.array(DetailSchema),
            v.description('An array of details, i.e. reason for unassigned services or shipments'),
            v.metadata({
              examples: [
                [
                  {
                    code: 3,
                    id: 'service-1',
                    reason: 'does not fit into any vehicle due to capacity',
                  },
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
          services: v.pipe(
            v.array(v.pipe(v.string(), v.description('Id of unassigned service'))),
            v.description('An array of ids of unassigned services'),
            v.metadata({ examples: [['service-1', 'service-3']] }),
          ),
          shipments: v.pipe(
            v.array(v.pipe(v.string(), v.description('Id of unassigned shipments'))),
            v.description('An array of ids of unassigned shipments'),
            v.metadata({ examples: [['shipment-5']] }),
          ),
        }),
      ),
      waiting_time: v.pipe(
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
        v.description('Overall waiting time in seconds.'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.description('Only available if status field indicates `finished`.'),
)

export type Solution = v.InferOutput<typeof SolutionSchema>

export const ResponseSchema = v.pipe(
  v.partial(
    v.object({
      copyrights: v.pipe(
        v.array(v.pipe(v.string(), v.description('Attribution'))),
        v.metadata({ examples: [['GraphHopper', 'OpenStreetMap contributors']] }),
      ),
      processing_time: v.pipe(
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
        v.description(
          'Processing time in ms. If job is still waiting in queue, processing_time is 0',
        ),
        v.metadata({ examples: [900000] }),
      ),
      solution: SolutionSchema,
      status: v.pipe(
        v.picklist(['waiting_in_queue', 'processing', 'finished']),
        v.description('Indicates the current status of the job'),
        v.metadata({ examples: ['finished'] }),
      ),
      waiting_time_in_queue: v.pipe(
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
        v.description('Waiting time in ms'),
        v.metadata({ examples: [300000] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const RouteRequestSchema = v.pipe(
  v.object({
    algorithm: v.optional(
      v.pipe(
        v.picklist(['round_trip', 'alternative_route']),
        v.description(
          'Rather than looking for the shortest or fastest path, this lets you solve two different problems related to routing:\nWith `round_trip`, the route will get you back to where you started. This is meant for fun (think of\na bike trip), so we will add some randomness. This requires `ch.disable=true`.\nWith `alternative_route`, we give you not one but several routes that are close to optimal, but\nnot too similar to each other. You can control both of these features with additional parameters, see below.\n',
        ),
      ),
    ),
    'alternative_route.max_paths': v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        2,
      ),
      v.description(
        'If `algorithm=alternative_route`, this parameter sets the number of maximum paths which should be calculated. Increasing can lead to worse alternatives.\n',
      ),
    ),
    'alternative_route.max_share_factor': v.pipe(
      v.optional(v.number(), 0.6),
      v.description(
        'If `algorithm=alternative_route`, this parameter specifies how similar an alternative route can be to the optimal route. Increasing can lead to worse alternatives.\n',
      ),
    ),
    'alternative_route.max_weight_factor': v.pipe(
      v.optional(v.number(), 1.4),
      v.description(
        'If `algorithm=alternative_route`, this parameter sets the factor by which the alternatives routes can be longer than the optimal route. Increasing can lead to worse alternatives.\n',
      ),
    ),
    avoid: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify which road classes and environments you would like to avoid.\nPossible values are `motorway`, `steps`, `track`, `toll`, `ferry`, `tunnel` and `bridge`.\nSeparate several values with `;`. Obviously not all the values make sense for all vehicle profiles e.g. `bike` is already forbidden on a `motorway`. Requires `ch.disable=true`.\n',
        ),
      ),
    ),
    block_area: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Block road access via a point with the format `latitude,longitude`\nor an area defined by a circle `lat,lon,radius` or a rectangle `lat1,lon1,lat2,lon2`.\nSeparate several values with `;`. Requires `ch.disable=true`.\n',
        ),
      ),
    ),
    calc_points: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If the points for the route should be calculated at all.\n'),
    ),
    'ch.disable': v.pipe(
      v.optional(v.boolean(), false),
      v.description('Use this parameter in combination with one or more parameters from below.\n'),
    ),
    curbsides: v.optional(
      v.pipe(
        v.array(v.picklist(['any', 'right', 'left'])),
        v.description(
          'Optional parameter. It specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. You need to specify this parameter for either none or all points. Only supported for motor vehicles and OpenStreetMap.',
        ),
        v.metadata({ examples: [['any', 'right']] }),
      ),
    ),
    debug: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If `true`, the output will be formatted.\n'),
    ),
    details: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional parameter to retrieve path details. You can request additional details for the route: `street_name`,\n`time`, `distance`, `max_speed`, `toll`, `road_class`, `road_class_link`, `road_access`, `road_environment`, `lanes`, and `surface`. Read more about the usage of path details [here](https://discuss.graphhopper.com/t/2539).\n',
        ),
      ),
    ),
    elevation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, a third coordinate, the altitude, is included with all positions in the response.\nThis changes the format of the `points` and `snapped_waypoints` fields of the response, in both their\nencodings. Unless you switch off the `points_encoded` parameter, you need special code on the\nclient side that can handle three-dimensional coordinates.\nA request can fail if the vehicle profile does not support elevation. See the features object for every vehicle profile.\n',
      ),
    ),
    heading_penalty: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        120,
      ),
      v.description(
        'Time penalty in seconds for not obeying a specified heading. Requires `ch.disable=true`.\n',
      ),
    ),
    headings: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Favour a heading direction for a certain point. Specify either one heading for the start point or as many as there are points.\nIn this case headings are associated by their order to the specific points. Headings are given as north based clockwise angle between 0 and 360 degree.\nThis parameter also influences the tour generated with `algorithm=round_trip` and forces the initial direction.  Requires `ch.disable=true`.\n',
        ),
      ),
    ),
    instructions: v.pipe(
      v.optional(v.boolean(), true),
      v.description('If instructions should be calculated and returned\n'),
    ),
    locale: v.pipe(
      v.optional(v.string(), 'en'),
      v.description(
        'The locale of the resulting turn instructions. E.g. `pt_PT` for Portuguese or `de` for German.\n',
      ),
    ),
    optimize: v.pipe(
      v.optional(v.string(), 'false'),
      v.description(
        'Normally, the calculated route will visit the points in the order you specified them.\nIf you have more than two points, you can set this parameter to `"true"` and the points may be re-ordered to minimize the total travel time.\nKeep in mind that the limits on the number of locations of the Route Optimization API applies, and the request costs more credits.\n',
      ),
    ),
    pass_through: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If `true`, u-turns are avoided at via-points with regard to the `heading_penalty`. Requires `ch.disable=true`.\n',
      ),
    ),
    point_hints: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional parameter. Specifies a hint for each point in the `points` array to prefer a certain street for the closest location lookup. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
        ),
        v.metadata({ examples: [['Lindenschmitstraße', 'Thalkirchener Str.']] }),
      ),
    ),
    points: v.optional(
      v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'The points for the route in an array of `[longitude,latitude]`. For instance, if you want to calculate a route from point A to B to C\nthen you specify `points: [ [A_longitude, A_latitude], [B_longitude, B_latitude], [C_longitude, C_latitude]]\n',
        ),
        v.metadata({
          examples: [
            [
              [11.539421, 48.118477],
              [11.559023, 48.12228],
            ],
          ],
        }),
      ),
    ),
    points_encoded: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Allows changing the encoding of location data in the response. The default is polyline encoding, which is compact\nbut requires special client code to unpack. (We provide it in our JavaScript client library!)\nSet this parameter to `false` to switch the encoding to simple coordinate pairs like `[lon,lat]`, or `[lon,lat,elevation]`.\nSee the description of the response format for more information.\n',
      ),
    ),
    'round_trip.distance': v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        10000,
      ),
      v.description(
        'If `algorithm=round_trip`, this parameter configures approximative length of the resulting round trip. Requires `ch.disable=true`.\n',
      ),
    ),
    'round_trip.seed': v.optional(
      v.pipe(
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
        v.description(
          'If `algorithm=round_trip`, this sets the random seed. Change this to get a different tour for each value.\n',
        ),
      ),
    ),
    snap_preventions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional parameter to avoid snapping to a certain road class or road environment. Current supported values `motorway`, `trunk`, `ferry`, `tunnel`, `bridge` and `ford`',
        ),
        v.metadata({ examples: [['motorway', 'ferry', 'tunnel']] }),
      ),
    ),
    vehicle: v.optional(
      v.pipe(
        v.intersect([
          VehicleProfileIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
            ),
          ),
        ]),
        v.metadata({ examples: ['bike'] }),
      ),
    ),
    weighting: v.pipe(
      v.optional(v.string(), 'fastest'),
      v.description(
        "Determines the way the ''best'' route is calculated. Default is `fastest`. Other options are `shortest` (e.g. for `vehicle=foot` or `bike`) and `short_fastest` which finds a reasonable balance between `shortest` and `fastest`. Requires `ch.disable=true`.\n",
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type RouteRequest = v.InferOutput<typeof RouteRequestSchema>

export const RouteResponsePathSchema = v.partial(
  v.object({
    ascend: v.pipe(v.number(), v.description('The total ascent, in meters.\n')),
    bbox: v.pipe(
      v.array(v.number()),
      v.description(
        'The bounding box of the route geometry. Format: `[minLon, minLat, maxLon, maxLat]`.\n',
      ),
    ),
    descend: v.pipe(v.number(), v.description('The total descent, in meters.\n')),
    details: v.pipe(
      v.object({}),
      v.description(
        'Details, as requested with the `details` parameter. Consider the value `{"street_name": [[0,2,"Frankfurter Straße"],[2,6,"Zollweg"]]}`.\nIn this example, the route uses two streets: The first, Frankfurter Straße, is\nused between `points[0]` and `points[2]`, and the second, Zollweg, between `points[2]` and `points[6]`.\nSee [here](https://discuss.graphhopper.com/t/2539) for discussion.\n',
      ),
    ),
    distance: v.pipe(
      v.number(),
      v.description(
        "The total distance, in meters. To get this information for one 'leg' please read [this blog post](https://www.graphhopper.com/blog/2019/11/28/routing-api-using-path-details/).\n",
      ),
    ),
    instructions: v.pipe(
      v.array(
        v.partial(
          v.object({
            distance: v.pipe(
              v.number(),
              v.description('The distance for this instruction, in meters.\n'),
            ),
            exit_number: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Only available for roundabout instructions (sign is 6). The count of exits at which the route leaves the roundabout.\n',
              ),
            ),
            interval: v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Two indices into `points`, referring to the beginning and the end of the segment of the route\nthis instruction refers to.\n',
              ),
            ),
            sign: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'A number which specifies the sign to show:\n\n| sign | description  |\n|---|---|\n|-98| an U-turn without the knowledge if it is a right or left U-turn |\n| -8| a left U-turn |\n| -7| keep left |\n| -6| **not yet used**: leave roundabout |\n| -3| turn sharp left |\n| -2| turn left |\n| -1| turn slight left |\n|  0| continue on street |\n|  1| turn slight right |\n|  2| turn right |\n|  3| turn sharp right |\n|  4| the finish instruction before the last point |\n|  5| the instruction before a via point |\n|  6| the instruction before entering a roundabout |\n|  7| keep right |\n|  8| a right U-turn |\n|  *| **For future compatibility** it is important that all clients are able to handle also unknown instruction sign numbers\n',
              ),
            ),
            street_name: v.pipe(
              v.string(),
              v.description('The name of the street to turn onto in order to follow the route.\n'),
            ),
            text: v.pipe(
              v.string(),
              v.description(
                'A description what the user has to do in order to follow the route. The language depends on the locale parameter.\n',
              ),
            ),
            time: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The duration for this instruction, in milliseconds.\n'),
            ),
            turn_angle: v.pipe(
              v.number(),
              v.description(
                'Only available for roundabout instructions (sign is 6). The radian of the route within the roundabout `0 < r < 2*PI` for clockwise and\n`-2*PI < r < 0` for counterclockwise turns.\n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'The instructions for this route. This feature is under active development, and our instructions can sometimes be misleading,\nso be mindful when using them for navigation.\n',
      ),
    ),
    points: v.intersect([
      v.pipe(
        v.any(),
        v.description(
          'The geometry of the route. The format depends on the value of `points_encoded`.\n',
        ),
      ),
      v.union([EncodedLineStringSchema, LineStringSchema]),
    ]),
    points_encoded: v.pipe(
      v.boolean(),
      v.description(
        'Whether the `points` and `snapped_waypoints` fields are polyline-encoded strings rather than JSON arrays\nof coordinates. See the field description for more information on the two formats.\n',
      ),
    ),
    points_order: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'An array of indices (zero-based), specifiying the order in which the input points are visited.\nOnly present if the `optimize` parameter was used.\n',
      ),
    ),
    snapped_waypoints: v.intersect([
      v.pipe(
        v.any(),
        v.description(
          'The snapped input points. The format depends on the value of `points_encoded`.\n',
        ),
      ),
      v.union([EncodedLineStringSchema, LineStringSchema]),
    ]),
    time: v.pipe(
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
      v.description(
        "The total travel time, in milliseconds. To get this information for one 'leg' please read [this blog post](https://www.graphhopper.com/blog/2019/11/28/routing-api-using-path-details/).\n",
      ),
    ),
  }),
)

export type RouteResponsePath = v.InferOutput<typeof RouteResponsePathSchema>

export const RouteResponseSchema = v.pipe(
  v.partial(v.object({ info: ResponseInfoSchema, paths: v.array(RouteResponsePathSchema) })),
  v.metadata({
    examples: [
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
  }),
)

export type RouteResponse = v.InferOutput<typeof RouteResponseSchema>

export const SymmetricalMatrixRequestSchema = v.pipe(
  v.object({
    curbsides: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional parameter. It specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. You need to specify this parameter for either none or all points. Only supported for motor vehicles and OpenStreetMap.',
        ),
      ),
    ),
    fail_fast: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies whether or not the matrix calculation should return with an error as soon as possible in case some points cannot be found or some points are not connected. If set to `false` the time/weight/distance matrix will be calculated for all valid points and contain the `null` value for all entries that could not be calculated. The `hint` field of the response will also contain additional information about what went wrong (see its documentation).',
      ),
    ),
    out_arrays: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies which matrices should be included in the response. Specify one or more of the following options `weights`, `times`, `distances`. The units of the entries of `distances` are meters, of `times` are seconds and of `weights` is arbitrary and it can differ for different vehicles or versions of this API.',
        ),
      ),
    ),
    point_hints: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional parameter. Specifies a hint for each point in the `points` array to prefer a certain street for the closest location lookup. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
        ),
      ),
    ),
    points: v.optional(
      v.pipe(
        v.array(v.array(v.number())),
        v.description(
          'Specify multiple points for which the weight-, route-, time- or distance-matrix should be calculated as follows: `[longitude,latitude]`. In this case the origins are identical to the destinations. Thus, if there are N points, NxN entries are calculated. The order of the point parameter is important. Specify at least three points. Cannot be used together with `from_point` or `to_point.`.',
        ),
      ),
    ),
    snap_preventions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional parameter to avoid snapping to a certain road class or road environment. Current supported values `motorway`, `trunk`, `ferry`, `tunnel`, `bridge` and `ford`',
        ),
      ),
    ),
    turn_costs: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies if turn restrictions should be considered. Enabling this option increases the matrix computation time. Only supported for motor vehicles and OpenStreetMap.',
      ),
    ),
    vehicle: v.optional(
      v.intersect([
        VehicleProfileIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type SymmetricalMatrixRequest = v.InferOutput<typeof SymmetricalMatrixRequestSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const postClusterHandler = defineHandler({
  json: ClusterRequestSchema,
  response: ClusterResponseSchema,
})

export const postClusterCalculateHandler = defineHandler({
  json: ClusterRequestSchema,
  response: JobIdSchema,
})

export const getClusterSolutionJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  response: ClusterResponseSchema,
})

export const getGeocodeHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string()),
    locale: v.optional(v.string(), 'en'),
    limit: v.pipe(
      v.optional(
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
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    reverse: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    debug: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    point: v.optional(v.string()),
    provider: v.optional(v.string(), 'default'),
  }),
  response: GeocodingResponseSchema,
})

export const getIsochroneHandler = defineHandler({
  query: v.object({
    point: v.string(),
    time_limit: v.pipe(
      v.optional(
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
        '600',
      ),
      v.metadata({ default: 600 }),
    ),
    distance_limit: v.optional(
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
    vehicle: v.optional(VehicleProfileIdSchema),
    buckets: v.pipe(
      v.optional(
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
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    reverse_flow: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    weighting: v.optional(v.picklist(['fastest', 'shortest']), 'fastest'),
  }),
  response: IsochroneResponseSchema,
})

export const postMatchHandler = defineHandler({
  query: v.partial(
    v.object({
      gps_accuracy: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vehicle: v.string(),
    }),
  ),
  response: RouteResponseSchema,
})

export const getMatrixHandler = defineHandler({
  query: v.object({
    point: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    from_point: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    to_point: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    point_hint: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    from_point_hint: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    to_point_hint: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    snap_prevention: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    curbside: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['any', 'right', 'left'])),
      ),
    ),
    from_curbside: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['any', 'right', 'left'])),
      ),
    ),
    to_curbside: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['any', 'right', 'left'])),
      ),
    ),
    out_array: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    vehicle: v.optional(VehicleProfileIdSchema),
    fail_fast: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    turn_costs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: MatrixResponseSchema,
})

export const postMatrixHandler = defineHandler({
  json: v.union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
  response: MatrixResponseSchema,
})

export const postMatrixCalculateHandler = defineHandler({
  json: v.union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
  response: JobIdSchema,
})

export const getMatrixSolutionJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  response: MatrixResponseSchema,
})

export const getRouteHandler = defineHandler({
  query: v.object({
    point: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    point_hint: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    snap_prevention: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    vehicle: v.optional(VehicleProfileIdSchema),
    curbside: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['any', 'right', 'left'])),
      ),
    ),
    turn_costs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    locale: v.optional(v.string(), 'en'),
    elevation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    details: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    optimize: v.optional(v.string(), 'false'),
    instructions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    calc_points: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    debug: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    points_encoded: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'ch.disable': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    weighting: v.optional(v.string(), 'fastest'),
    heading: v.optional(
      v.pipe(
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
    ),
    heading_penalty: v.pipe(
      v.optional(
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
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
    pass_through: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    block_area: v.optional(v.string()),
    avoid: v.optional(v.string()),
    algorithm: v.optional(v.picklist(['round_trip', 'alternative_route'])),
    'round_trip.distance': v.pipe(
      v.optional(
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
        '10000',
      ),
      v.metadata({ default: 10000 }),
    ),
    'round_trip.seed': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    'alternative_route.max_paths': v.pipe(
      v.optional(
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
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    'alternative_route.max_weight_factor': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1.4',
      ),
      v.metadata({ default: 1.4 }),
    ),
    'alternative_route.max_share_factor': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0.6',
      ),
      v.metadata({ default: 0.6 }),
    ),
  }),
  response: RouteResponseSchema,
})

export const postRouteHandler = defineHandler({
  json: RouteRequestSchema,
  response: RouteResponseSchema,
})

export const getRouteInfoHandler = defineHandler({ response: InfoResponseSchema })

export const postVrpHandler = defineHandler({ json: RequestSchema, response: ResponseSchema })

export const postVrpOptimizeHandler = defineHandler({ json: RequestSchema, response: JobIdSchema })

export const getVrpSolutionJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  response: ResponseSchema,
})
