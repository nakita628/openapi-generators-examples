import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SnappedWaypointSchema = type({
  'lat?': type('number').describe('Latitude of location.'),
  'lon?': type('number').describe('Longitude of location.'),
}).describe(
  'Access point to the (road)network. It is only available if `return_snapped_waypoints` is true (be default it is false).',
)

export type SnappedWaypoint = typeof SnappedWaypointSchema.infer

export const ResponseAddressSchema = type({
  'lat?': type('number').describe('Latitude of location.'),
  'location_id?': type('string').describe('Specifies the id of the location.'),
  'lon?': type('number').describe('Longitude of location.'),
  'name?': type('string').describe('Name of location.'),
  'snapped_waypoint?': SnappedWaypointSchema,
  'street_hint?': type('string').describe(
    'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
  ),
}).describe('Address of activity')

export type ResponseAddress = typeof ResponseAddressSchema.infer

export const ActivitySchema = type({
  'address?': ResponseAddressSchema,
  'arr_date_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Arrival date time with offset like this 1970-01-01T01:00+01:00. If you do not use time-dependent optimization, this is `null`.',
  ),
  'arr_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Arrival time at this activity in seconds. If type is `start`, this is not available (since it makes no sense to have `arr_time` at start). However, `end_time` is available and actually means \\"departure time\\" at start location. It is important to note that `arr_time` does not necessarily mean \\"start of underlying activity\\", it solely means arrival time at activity location. If this activity has no time windows and if there are no further preparation times, `arr_time` is equal to activity start time.',
    ),
  'distance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('cumulated distance from start to this activity in m'),
  'driving_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('cumulated driving time from start to this driver activity in seconds'),
  'end_date_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'End date time with offset like this 1970-01-01T01:00+01:00. If you do not use time-dependent optimization, this is `null`.',
  ),
  'end_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'End time of and thus departure time at this activity. If type is `end`, this is not available (since it makes no sense to have an `end_time` at end) `end_time` at each activity is equal to the departure time at the activity location.',
    ),
  'id?': type('string').describe(
    'Id referring to the underlying service or shipment, i.e. the shipment or service this activity belongs to',
  ),
  'load_after?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'dimension value',
    ),
  )
    .array()
    .describe('Array with size/capacity dimensions after this activity'),
  'load_before?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'dimension value',
    ),
  )
    .array()
    .describe('Array with size/capacity dimensions before this activity'),
  'location_id?': type('string').describe('Id that refers to address'),
  'preparation_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('preparation time at this activity in seconds'),
  'type?': type(
    "'start' | 'end' | 'service' | 'pickupShipment' | 'deliverShipment' | 'pickup' | 'delivery' | 'break'",
  ).describe('type of activity'),
  'waiting_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Waiting time at this activity in seconds. A waiting time can occur if the activity has at least one time window. If `arr_time` < `time_window.earliest` a waiting time of `time_window_earliest` - `arr_time` occurs.',
    ),
})

export type Activity = typeof ActivitySchema.infer

export const AddressSchema = type({
  'curbside?': type("'right' | 'left' | 'any'").describe(
    'Optional parameter. Specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. Only supported for motor vehicles and OpenStreetMap.',
  ),
  lat: type('number').describe('Latitude of location.'),
  location_id: type('string').describe('Specifies the id of the location.'),
  lon: type('number').describe('Longitude of location.'),
  'name?': type('string').describe('Name of location.'),
  'street_hint?': type('string').describe(
    'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
  ),
})

export type Address = typeof AddressSchema.infer

export const AlgorithmSchema = type({
  'objective?': "'transport_time' | 'completion_time'",
  'problem_type?': "'min' | 'min-max'",
}).describe('Use `objectives` instead.')

export type Algorithm = typeof AlgorithmSchema.infer

export const ErrorMessageSchema = type({
  'details?': type('string').describe('Details'),
  'message?': type('string').describe('error message'),
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const BadRequestSchema = type({
  'hints?': type(ErrorMessageSchema).array().describe('Optional error information.'),
  'message?': type('string').describe('Short error message'),
  'status?': type('string').describe('status'),
})

export type BadRequest = typeof BadRequestSchema.infer

export const ClusterSchema = type({
  'ids?': type('string[]').describe('Array of customer ids assigned to this specific cluster'),
  'quantity?': type('number').describe('Cluster size'),
})

export type Cluster = typeof ClusterSchema.infer

export const ClusterConfigurationClusteringSchema = type({
  'max_quantity?': type('number').describe('Specifies max. quantity in a cluster'),
  'min_quantity?': type('number').describe('Specifies min. quantity in a cluster'),
  'num_clusters?': type('number').describe('Specifies the number of clusters'),
})

export type ClusterConfigurationClustering = typeof ClusterConfigurationClusteringSchema.infer

export const ClusterConfigurationRoutingSchema = type({
  'cost_per_meter?': type('number').describe('Cost per meter (travel distance)'),
  'cost_per_second?': type('number').describe('Cost per second (travel time)'),
  'profile?': type('string').describe(
    'The routing profile for which the travel times and distances should be calculated. Other profiles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap)',
  ),
})

export type ClusterConfigurationRouting = typeof ClusterConfigurationRoutingSchema.infer

export const ClusterConfigurationSchema = type({
  'clustering?': ClusterConfigurationClusteringSchema,
  'response_type?': type('string').describe(
    'Specifies the response format. You can either choose `geojson` or `json`.',
  ),
  'routing?': ClusterConfigurationRoutingSchema,
})

export type ClusterConfiguration = typeof ClusterConfigurationSchema.infer

export const ClusterCustomerAddressSchema = type({
  'lat?': type('number').describe('Latitude'),
  'lon?': type('number').describe('Longitude'),
  'street_hint?': type('string').describe(
    'Optional parameter. Specifies a hint for each address to better snap the coordinates (lon,lat) to road network. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
  ),
})

export type ClusterCustomerAddress = typeof ClusterCustomerAddressSchema.infer

export const ClusterCustomerSchema = type({
  'address?': ClusterCustomerAddressSchema,
  'id?': type('string').describe('id of customer'),
  'quantity?': type('number').describe('demand of customer'),
})

export type ClusterCustomer = typeof ClusterCustomerSchema.infer

export const ClusterRequestSchema = type({
  'configuration?': ClusterConfigurationSchema,
  'customers?': type(ClusterCustomerSchema).array(),
})

export type ClusterRequest = typeof ClusterRequestSchema.infer

export const ClusterResponseSchema = type({
  'clusters?': type(ClusterSchema).array(),
  'copyrights?': 'string[]',
  'processing_time?': 'number',
  'status?': type("'waiting_in_queue' | 'processing' | 'finished'").describe(
    'Indicates the current status of the job',
  ),
  'waiting_time_in_queue?': 'number',
})

export type ClusterResponse = typeof ClusterResponseSchema.infer

export const RoutingSchema = type({
  'calc_points?': type('boolean').describe(
    'It lets you specify whether the API should provide you with route geometries for vehicle routes or not. Thus, you do not need to do extra routing to get the polyline for each route.',
  ),
  'consider_traffic?': type('boolean').describe(
    'indicates whether historical traffic information should be considered',
  ),
  'curbside_strictness?': type("'ignore' | 'soft' | 'strict'").describe(
    'In some cases curbside constraints cannot be fulfilled. For example in one-way streets you cannot arrive at a building that is on the left side of the street such that the building is to the right of you (unless you drove the one-way street the wrong/illegal way). You can set the `curbside_strictness` to `soft` to ignore the curbside constraint in such cases or set it to `strict` to get an error response instead. You can also set it to `ignore` to ignore all curbside constraints (this is useful to compare the results with and without constraints without modifying every single address).',
  ),
  'fail_fast?': type('boolean').describe(
    'indicates whether matrix calculation should fail fast when points cannot be connected',
  ),
  'network_data_provider?': type("'openstreetmap' | 'tomtom'").describe(
    'specifies the data provider, read more about it [here](#section/Map-Data-and-Routing-Profiles).',
  ),
  'return_snapped_waypoints?': type('boolean').describe(
    'Indicates whether a solution includes snapped waypoints. In contrary to the address coordinate a snapped waypoint is the access point to the (road) network.',
  ),
  'snap_preventions?': type("'motorway' | 'trunk' | 'bridge' | 'ford' | 'tunnel' | 'ferry'")
    .array()
    .describe(
      'Prevents snapping locations to road links of specified road types, e.g. to motorway.',
    ),
}).describe('This contains all routing specific configurations.')

export type Routing = typeof RoutingSchema.infer

export const ConfigurationSchema = type({ 'routing?': RoutingSchema }).describe(
  'Specifies general configurations that are taken into account when solving the vehicle routing problem.',
)

export type Configuration = typeof ConfigurationSchema.infer

export const CostMatrixSchema = type({
  'data?': type({
    'distances?': type('number[][]').and(type('unknown[] >= 1')),
    'info?': type({ 'copyrights?': 'string[]', 'took?': 'number' }).describe(
      'Additional information for your request',
    ),
    'times?': type(
      type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ).array(),
    ).and(type('unknown[] >= 1')),
  }).describe('JSON data of matrix response'),
  'location_ids?': 'string[]',
  'profile?': type('string').describe('vehicle profile or empty if catch all fallback'),
  'type?': type("'default' | 'google'").describe(
    'type of cost matrix, currently default or google are supported',
  ),
})

export type CostMatrix = typeof CostMatrixSchema.infer

export const DetailSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Reason code\n\nCode   |  Reason\n:------|:---------\n1 | cannot serve required skill\n2 | cannot be visited within time window\n3 | does not fit into any vehicle due to capacity\n4 | cannot be assigned due to max distance constraint of vehicles\n21 | could not be assigned due to relation constraint\n22 | could not be assigned due to allowed vehicle constraint\n23 | could not be assigned due to max-time-in-vehicle constraint\n24 | driver does not need a break\n25 | could not be assigned due to disallowed vehicle constraint\n26 | could not be assigned due to max drive time constraint\n27 | could not be assigned due to max job constraint\n28 | could not be assigned due to max activity constraint\n50 | underlying location cannot be accessed over road network by at least one vehicle\n',
  ),
  'id?': type('string').describe('Id of unassigned service/shipment'),
  'reason?': type('string').describe('Human readable reason as listed above'),
})

export type Detail = typeof DetailSchema.infer

export const DriveTimeBreakSchema = type({
  duration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the duration of the break in seconds.'),
  'initial_driving_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Specifies the initial (current) driving time of a driver to allow dynamic adaptations in seconds.',
    ),
  max_driving_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the max driving time (in a row) without break in seconds.'),
  'possible_split?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Array specifying how a break duration (in seconds) can be split into several smaller breaks',
    ),
})

export type DriveTimeBreak = typeof DriveTimeBreakSchema.infer

export const EncodedLineStringSchema = type('string').describe(
  "A polyline-encoded list of positions. You'll need to decode this string in client code. We provide open source code in [Java](https://github.com/graphhopper/graphhopper/blob/e649aaed8d3f4378bf2d8889bbbc2318261eabb2/web-api/src/main/java/com/graphhopper/http/WebHelper.java#L54) and [JavaScript](https://github.com/graphhopper/directions-api-js-client/blob/cf43d1a5bc93a3e8007a44fcfc551117e4fa49bc/src/GHUtil.js#L27).",
)

export type EncodedLineString = typeof EncodedLineStringSchema.infer

export const GHErrorSchema = type({
  'hints?': type(type({ 'message?': 'string' }))
    .array()
    .describe('Optional error information.'),
  'message?': 'string',
})

export type GHError = typeof GHErrorSchema.infer

export const GeocodingPointSchema = type({
  'lat?': type('number').describe('Latitude'),
  'lng?': type('number').describe('Longitude'),
})

export type GeocodingPoint = typeof GeocodingPointSchema.infer

export const GeocodingLocationSchema = type({
  'city?': type('string').describe('The city of the address'),
  'country?': type('string').describe('The country of the address'),
  'housenumber?': type('string').describe('The housenumber of the address'),
  'name?': type('string').describe('The name of the entity. Can be a boundary, POI, address, etc'),
  'osm_id?': type('string').describe('The OSM ID of the entity'),
  'osm_key?': type('string').describe('The OSM key of the entity'),
  'osm_type?': type('string').describe('N = node, R = relation, W = way'),
  'point?': GeocodingPointSchema,
  'postcode?': type('string').describe('The postcode of the address'),
  'state?': type('string').describe('The state of the address'),
  'street?': type('string').describe('The street of the address'),
})

export type GeocodingLocation = typeof GeocodingLocationSchema.infer

export const GeocodingResponseSchema = type({
  'hits?': type(GeocodingLocationSchema).array(),
  'took?': type('number').describe('in ms'),
})

export type GeocodingResponse = typeof GeocodingResponseSchema.infer

export const GroupRelationSchema = type({
  groups: type(type('string').describe('group of services or shipments'))
    .array()
    .describe('An array of groups that should be related'),
  type: type('string').describe(
    'Specifies the type of relation. It must be either of type `in_sequence` or `in_direct_sequence`.\n',
  ),
})

export type GroupRelation = typeof GroupRelationSchema.infer

export const InfoResponseSchema = type({
  'bbox?': type('string').describe(
    'The bounding box of the geographical area covered by this GraphHopper instance. Format: `"minLon,minLat,maxLon,maxLat"\n',
  ),
  'features?': type({}).describe(
    'The supported features, such as elevation, per vehicle profile.\n',
  ),
  'version?': type('string').describe(
    'The version of the GraphHopper server that provided this response. This is not related to the API version.\n',
  ),
}).describe('Information about the server and the geographical area that it covers.')

export type InfoResponse = typeof InfoResponseSchema.infer

export const InternalErrorMessageSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': type('string').describe('Details'),
})

export type InternalErrorMessage = typeof InternalErrorMessageSchema.infer

export const PolygonSchema = type({ 'coordinates?': 'number[][][]', 'type?': 'string' })

export type Polygon = typeof PolygonSchema.infer

export const IsochroneResponsePolygonSchema = type({
  'geometry?': PolygonSchema,
  'properties?': type({
    'bucket?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'type?': 'string',
}).describe('A found path')

export type IsochroneResponsePolygon = typeof IsochroneResponsePolygonSchema.infer

export const IsochroneResponseSchema = type({
  'copyrights?': 'string[]',
  'polygons?': type(IsochroneResponsePolygonSchema)
    .array()
    .describe(
      'The list of polygons in GeoJson format. It can be used e.g. in the Leaflet framework:\n\n```\nL.geoJson(json.polygons).addTo(map)\n```\n\nThe number of polygon is identical to the specified buckets in the query. Every polygon contains the bucket number in the properties section of the GeoJson.\n',
    ),
})

export type IsochroneResponse = typeof IsochroneResponseSchema.infer

export const JobIdSchema = type({
  'job_id?': type('string.uuid').describe(
    'UUID. Unique id for your job/request with which you can fetch your solution',
  ),
})

export type JobId = typeof JobIdSchema.infer

export const JobRelationSchema = type({
  ids: type('string[]').describe(
    'Specifies an array of shipment and/or service ids that are in relation. If you deal with services then you need to use the id of your services in ids. To also consider sequences of the pickups and deliveries of your shipments, you need to use a special ID, i.e. use your shipment id plus the keyword `_pickup` or `_delivery`. If you want to place a service or shipment activity at the beginning of your route, use the special ID `start`. In turn, use `end` to place it at the end of the route.',
  ),
  type: type('string').describe(
    'Specifies the type of relation. It must be either of type `in_same_route`, `in_sequence` or `in_direct_sequence`.\n\n`in_same_route`: As the name suggest, it enforces the specified services or shipments to be in the same route. It can be specified as follows:\n\n```json\n{\n   "type": "in_same_route",\n   "ids": ["serv_i_id","serv_j_id"]\n}\n```\n\nThis enforces service i to be in the same route as service j no matter which vehicle will be employed. If a specific vehicle (driver) is required to conduct this, just add a `vehicle_id` like this:\n\n```\n{\n   "type": "in_same_route",\n   "ids": ["serv_i_id","serv_j_id"],\n   "vehicle_id": "vehicle1"\n}\n```\n\nThis not only enforce service i and j to be in the same route, but also makes sure that both services are in the route of `vehicle1`.\n\n*Tip*: This way initial loads and vehicle routes can be modelled. For example, if your vehicles are already on the road and new orders come in, then vehicles can still be rescheduled subject to the orders that have already been assigned to these vehicles.\n\n\n\n`in_sequence`: This relation type enforces n jobs to be in sequence. It can be specified as\n\n```json\n{\n   "type": "in_sequence",\n   "ids": ["serv_i_id","serv_j_id"]\n}\n```\n\nwhich means that service j need to be in the same route as service i AND it needs to occur somewhere after service i. As described above if a specific vehicle needs to conduct this, just add `vehicle_id`.\n\n\n`in_direct_sequence`: This enforces n services or shipments to be in direct sequence. It can be specified as\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["serv_i_id","serv_j_id","serv_k_id"]\n}\n```\n\nyielding service j to occur directly after service i, and service k to occur directly after service j i.e. in strong order. Again, a vehicle can be assigned a priority by adding a `vehicle_id` to the relation.\n\n\n*Special IDs*:\nIf you look at the previous example and you want service i to be the first in the route, use the special ID `start` as follows:\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["start","serv_i_id","serv_j_id","serv_k_id"]\n}\n```\n\nLatter enforces the direct sequence of i, j and k at the beginning of the route. If this sequence should be bound to the end of the route, use the special ID `end` like this:\n\n```json\n{\n   "type": "in_direct_sequence",\n   "ids": ["serv_i_id","service_j_id","serv_k_id","end"]\n}\n```\n\nIf you deal with services then you need to use the \'id\' of your services in the field \'ids\'. To also consider sequences of the pickups and deliveries of your shipments, you need to use a special ID, i.e. use the shipment id plus the keyword `_pickup` or `_delivery`. For example, to ensure that the pickup and delivery of the shipment with the id \'my_shipment\' are direct neighbors, you need the following specification:\n\n```\n{\n   "type": "in_direct_sequence",\n   "ids": ["my_ship_pickup","my_ship_delivery"]\n}\n```\n\n',
  ),
  'vehicle_id?': type('string').describe(
    'Id of pre-assigned vehicle, i.e. the vehicle id that is determined to conduct the services and shipments in this relation.',
  ),
})

export type JobRelation = typeof JobRelationSchema.infer

export const LineStringSchema = type({
  'coordinates?': type('number[][]').describe(
    'A list of coordinate pairs or triples, `[lon,lat]` or `[lon,lat,elevation]`.\n',
  ),
  'type?': 'string',
})

export type LineString = typeof LineStringSchema.infer

export const VehicleProfileIdSchema = type(
  "'car' | 'bike' | 'foot' | 'hike' | 'mtb' | 'racingbike' | 'scooter' | 'truck' | 'small_truck'",
)

export type VehicleProfileId = typeof VehicleProfileIdSchema.infer

export const MatrixRequestSchema = type({
  'fail_fast?': type('boolean').describe(
    'Specifies whether or not the matrix calculation should return with an error as soon as possible in case some points cannot be found or some points are not connected. If set to `false` the time/weight/distance matrix will be calculated for all valid points and contain the `null` value for all entries that could not be calculated. The `hint` field of the response will also contain additional information about what went wrong (see its documentation).',
  ),
  'from_curbsides?': type('string[]').describe('See `curbsides`of symmetrical matrix'),
  'from_point_hints?': type('string[]').describe('See `point_hints`of symmetrical matrix'),
  'from_points?': type('number[][]').describe(
    'The starting points for the routes in an array of `[longitude,latitude]`. For instance, if you want to calculate three routes from point A such as A->1, A->2, A->3 then you have one `from_point` parameter and three `to_point` parameters.',
  ),
  'out_arrays?': type('string[]').describe(
    'Specifies which matrices should be included in the response. Specify one or more of the following options `weights`, `times`, `distances`. The units of the entries of `distances` are meters, of `times` are seconds and of `weights` is arbitrary and it can differ for different vehicles or versions of this API.',
  ),
  'snap_preventions?': type('string[]').describe('See `snap_preventions` of symmetrical matrix'),
  'to_curbsides?': type('string[]').describe('See `curbsides`of symmetrical matrix'),
  'to_point_hints?': type('string[]').describe('See `point_hints`of symmetrical matrix'),
  'to_points?': type('number[][]').describe(
    'The destination points for the routes in an array of `[longitude,latitude]`.',
  ),
  'turn_costs?': type('boolean').describe(
    'Specifies if turn restrictions should be considered. Enabling this option increases the matrix computation time. Only supported for motor vehicles and OpenStreetMap.',
  ),
  'vehicle?': type(VehicleProfileIdSchema).and(
    type('unknown').describe(
      'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
    ),
  ),
})

export type MatrixRequest = typeof MatrixRequestSchema.infer

export const ResponseInfoSchema = type({
  'copyrights?': type('string[]').describe(
    'Attribution according to our documentation is necessary if no white-label option included.',
  ),
  'took?': 'number',
}).describe('Additional information for your request')

export type ResponseInfo = typeof ResponseInfoSchema.infer

export const MatrixResponseSchema = type({
  'distances?': type('number[][]').describe(
    'The distance matrix for the specified points in the same order as the time matrix. The distances are in meters. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
  ),
  'hints?': type(
    type({
      'details?': type('string').describe('Details of this hint'),
      'invalid_from_points?': type('number[]').describe(
        'Optional. An array of from_point indices of points that could not be found. Will only be added if `fail_fast=false` and some `from_point`s were not found.`',
      ),
      'invalid_to_points?': type('number[]').describe(
        'Optional. An array of to_point indices of points that could not be found. Will only be added if `fail_fast=false` and some `to_point`s were not found.`',
      ),
      'message?': type('string').describe('Short description of this hint'),
      'point_pairs?': type('number[][]').describe(
        'Optional. An array of two-element arrays representing the from/to_point indices of points for which no connection could be found. Will only be added if `fail_fast=false` and some connections were not found.',
      ),
    }),
  )
    .array()
    .describe('Optional. Additional response data.'),
  'info?': ResponseInfoSchema,
  'times?': type('number[][]').describe(
    'The time matrix for the specified points in the order [[from1->to1, from1->to2, ...], [from2->to1, from2->to2, ...], ...]. The times are in seconds. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
  ),
  'weights?': type('number[][]').describe(
    'The weight matrix for the specified points in the same order as the time matrix. The weights for different vehicles can have a different unit but the weights array is perfectly suited as input for Vehicle Routing Problems as it is currently faster to calculate. If `fail_fast=false` the matrix will contain `null` for connections that could not be found.',
  ),
})

export type MatrixResponse = typeof MatrixResponseSchema.infer

export const ObjectiveSchema = type({
  type: type("'min' | 'min-max'").describe(
    'Type of objective function, i.e. `min` or `min-max`.\n\n * `min`: Minimizes the objective value.\n * `min-max`: Minimizes the maximum objective value.\n\nFor instance, `min` -> `vehicles` minimizes the number of employed vehicles.\n`min` -> `completion_time` minimizes the sum of your vehicle routes\' completion time.\n\nIf you use, for example, `min-max` -> `completion_time`, it minimizes the maximum of your vehicle routes\' completion time, i.e. it minimizes the overall makespan.\nThis only makes sense if you have more than one vehicle. In case of one vehicle, switching from `min` to `min-max` should not have any impact.\nIf you have more than one vehicle, then the algorithm tries to constantly move stops from one vehicle to another such that\nthe completion time of longest vehicle route can be further reduced. For example, if you have one vehicle that takes 8 hours\nto serve all customers, adding another vehicle (and using `min-max`) might halve the time to serve all customers to 4 hours. However,\nthis usually comes with higher transport costs.\n\nIf you want to minimize `vehicles` first and, second, `completion_time`, you can also combine different objectives like this:\n\n```json\n"objectives" : [\n   {\n      "type": "min",\n      "value": "vehicles"\n   },\n   {\n      "type": "min",\n      "value": "completion_time"\n   }\n]\n```\n\nIf you want to balance activities or the number of stops among all employed drivers, you need to specify it as follows:\n\n```json\n"objectives" : [\n   {\n      "type": "min-max",\n      "value": "completion_time"\n   },\n   {\n      "type": "min-max",\n      "value": "activities"\n   }\n]\n```\n',
  ),
  value: type("'completion_time' | 'transport_time' | 'vehicles' | 'activities'").describe(
    "The value of the objective function.\nThe objective value `transport_time` solely considers the time\nyour drivers spend on the road, i.e. transport time. In contrary to `transport_time`, `completion_time` also takes waiting times at customer sites into account.\nThe `completion_time` of a route is defined as the time from starting to ending the route,\ni.e. the route's transport time, the sum of waiting times plus the sum of activity durations.\nNote that choosing `transport_time` or `completion_time` only makes a difference if you specified time windows for your services/shipments since only in\nscenarios with time windows waiting times can occur.\nThe objective value `vehicles` can only be used along with `min` and minimizes vehicles.\n",
  ),
})

export type Objective = typeof ObjectiveSchema.infer

export const TimeWindowSchema = type({
  'earliest?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Specifies the opening time of the time window in seconds, i.e. the earliest time the service can start.',
    ),
  'latest?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Specifies the closing time of the time window in seconds, i.e. the latest time the service can start.',
    ),
})

export type TimeWindow = typeof TimeWindowSchema.infer

export const StopSchema = type({
  'address?': AddressSchema.describe('Specifies pickup or delivery address.'),
  'duration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800'))
    .describe(
      'Specifies the duration of the pickup or delivery in seconds, e.g. how long it takes unload items at the customer site.',
    ),
  'group?': type('string').describe(
    'Group this stop belongs to. See the group relation and [this post](https://discuss.graphhopper.com/t/4040) on how to utilize this.',
  ),
  'preparation_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800'))
    .describe(
      'Specifies the preparation time in seconds. It can be used to model parking lot search time since if you have 3 identical locations in a row, it only falls due once.',
    ),
  'time_windows?': type(TimeWindowSchema)
    .array()
    .describe(
      'Specifies an array of time window objects (see time window object below). For example, if an item needs to be delivered between 7am and 10am then specify the array as follows: [ { "earliest": 25200, "latest" : 32400 } ] (starting the day from 0 in seconds).',
    ),
})

export type Stop = typeof StopSchema.infer

export const PickupSchema = StopSchema

export type Pickup = typeof PickupSchema.infer

export const ServiceSchema = type({
  'address?': AddressSchema,
  'allowed_vehicles?': type('string[]').describe(
    'Specifies an array of allowed vehicles, i.e. array of vehicle ids. For example, if this service can only be conducted EITHER by `technician_peter` OR `technician_stefan` specify this as follows: `["technician_peter","technician_stefan"]`.',
  ),
  'disallowed_vehicles?': type('string[]').describe(
    'Specifies an array of disallowed vehicles, i.e. array of vehicle ids.',
  ),
  'duration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800'))
    .describe(
      'Specifies the duration of the service in seconds, i.e. how long it takes at the customer site.',
    ),
  'group?': type('string').describe(
    'Group this service belongs to. See the group relation and [this post](https://discuss.graphhopper.com/t/4040) on how to utilize this.',
  ),
  id: type('string').describe(
    'Specifies the id of the service. Ids need to be unique so there must not be two services/shipments with the same id.',
  ),
  'max_time_in_vehicle?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Specifies the maximum time in seconds a delivery can stay in the vehicle. Currently, it only works with services of "type":"delivery".',
    ),
  'name?': type('string').describe('Meaningful name for service, e.g. `"deliver pizza"`.'),
  'preparation_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800'))
    .describe(
      'Specifies the preparation time in seconds. It can be used to model parking lot search time since if you have 3 identical locations in a row, it only falls due once.',
    ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the priority. Can be 1 = high priority to 10 = low priority. Often there are more services/shipments than the available vehicle fleet can handle. Then you can set priorities to differentiate high priority tasks from those that could be left unassigned. I.e. the lower the priority the earlier these tasks are omitted in the solution.',
  ),
  'required_skills?': type('string[]').describe(
    'Specifies an array of required skills, i.e. array of string (not case sensitive). For example, if this service needs to be conducted by a technician having a `drilling_machine` and a `screw_driver` then specify the array as follows: `["drilling_machine","screw_driver"]`. This means that the service can only be done by a vehicle (technician) that has the skills `drilling_machine` AND `screw_driver` in its skill array. Otherwise it remains unassigned.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Size can have multiple dimensions and should be in line with the capacity dimension array of the vehicle type. For example, if the item that needs to be delivered has two size dimension, volume and weight, then specify it as follow [ 20, 5 ] assuming a volume of 20 and a weight of 5.',
    ),
  'time_windows?': type(TimeWindowSchema)
    .array()
    .describe(
      'Specifies an array of time window objects (see time_window object below). Specify the time either with the recommended Unix time stamp (the number of seconds since 1970-01-01) or you can also count the seconds relative to Monday morning 00:00 and define the whole week in seconds. For example, Monday 9am is then represented by 9hour * 3600sec/hour = 32400. In turn, Wednesday 1pm corresponds to 2day * 24hour/day * 3600sec/hour + 1day * 13hour/day * 3600sec/hour = 219600. See this tutorial for more information.',
    ),
  'type?': type("'service' | 'pickup' | 'delivery'").describe(
    'Specifies type of service. This makes a difference if items are loaded or unloaded, i.e. if one of the size dimensions > 0. If it is specified as `service` or `pickup`, items are loaded and will stay in the vehicle for the rest of the route (and thus consumes capacity for the rest of the route). If it is a `delivery`, items are implicitly loaded at the beginning of the route and will stay in the route until delivery (and thus releases capacity for the rest of the route).',
  ),
})

export type Service = typeof ServiceSchema.infer

export const ShipmentSchema = type({
  'allowed_vehicles?': type('string[]').describe(
    'Specifies an array of allowed vehicles, i.e. array of vehicle ids. For example, if this shipment can only be conducted EITHER by "technician_peter" OR "technician_stefan" specify this as follows: ["technician_peter","technician_stefan"].',
  ),
  delivery: StopSchema,
  'disallowed_vehicles?': type('string[]').describe(
    'Specifies an array of disallowed vehicles, i.e. array of vehicle ids.',
  ),
  id: type('string').describe(
    'Specifies the id of the shipment. Ids need to be unique so there must not be two services/shipments with the same id.',
  ),
  'max_time_in_vehicle?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the maximum time in seconds a shipment can stay in the vehicle.'),
  'name?': type('string').describe(
    'Meaningful name for shipment, e.g. "pickup and deliver pizza to Peter".',
  ),
  pickup: StopSchema,
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the priority. Can be 1 = high priority to 10 = low priority. Often there are more services/shipments than the available vehicle fleet can handle. Then you can set priorities to differentiate high priority tasks from those that could be left unassigned. I.e. the lower the priority the earlier these tasks are omitted in the solution.',
  ),
  'required_skills?': type('string[]').describe(
    'Specifies an array of required skills, i.e. array of string (not case sensitive). For example, if this shipment needs to be conducted by a technician having a `drilling_machine` and a `screw_driver` then specify the array as follows: `["drilling_machine","screw_driver"]`. This means that the service can only be done by a vehicle (technician) that has the skills `drilling_machine` AND `screw_driver` in its skill array. Otherwise it remains unassigned.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Size can have multiple dimensions and should be in line with the capacity dimension array of the vehicle type. For example, if the item that needs to be delivered has two size dimension, volume and weight, then specify it as follow [ 20, 5 ] assuming a volume of 20 and a weight of 5.',
    ),
})

export type Shipment = typeof ShipmentSchema.infer

export const VehicleTypeSchema = type({
  'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Specifies an array of capacity dimension values which need to be int values. For example, if there are two dimensions such as volume and weight then it needs to be defined as [ 1000, 300 ] assuming a maximum volume of 1000 and a maximum weight of 300.',
    ),
  'consider_traffic?': type('boolean').describe(
    'Specifies whether traffic should be considered. if "tomtom" is used and this is false, free flow travel times from "tomtom" are calculated. If this is true, historical traffic info are used. We do not yet have traffic data for "openstreetmap", thus, setting this true has no effect at all.',
  ),
  'cost_per_activation?': type('number').describe(
    '**_BETA feature_**! Cost parameter vehicle activation, i.e. fixed costs per vehicle',
  ),
  'cost_per_meter?': type('number').describe(
    '**_BETA feature_**! Cost parameter per distance unit, here meter is used',
  ),
  'cost_per_second?': type('number').describe(
    '**_BETA feature_**! Cost parameter per time unit, here second is used',
  ),
  'network_data_provider?': type("'openstreetmap' | 'tomtom'").describe(
    'Specifies the network data provider. Either use [`openstreetmap`](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) (default) or [`tomtom`](#section/Map-Data-and-Routing-Profiles/TomTom) (add-on required).',
  ),
  'profile?': type(
    type('unknown').describe(
      'Specifies the vehicle profile of this type. The profile is used to determine the network, speed and other physical attributes to use for routing the vehicle.',
    ),
  ).and(VehicleProfileIdSchema),
  'service_time_factor?': type('number').describe(
    'Specifies a service time factor for this vehicle type. If the vehicle/driver that uses this type is able to conduct the service as double as fast as it is determined in the corresponding service or shipment then set it to 0.5.',
  ),
  'speed_factor?': type('number').describe(
    'Specifies a speed factor for this vehicle type. If the vehicle that uses this type needs to be only half as fast as what is actually calculated with our routing engine then set the speed factor to 0.5.',
  ),
  type_id: type('string').describe(
    'Specifies the id of the vehicle type. If a vehicle needs to be of this type, it should refer to this with its type_id attribute.',
  ),
})

export type VehicleType = typeof VehicleTypeSchema.infer

export const TimeWindowBreakSchema = type({
  duration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the duration of the break in seconds.'),
  earliest: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the earliest start time of the break in seconds.'),
  latest: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the latest start time of break in seconds.'),
})

export type TimeWindowBreak = typeof TimeWindowBreakSchema.infer

export const VehicleSchema = type({
  'break?': type(TimeWindowBreakSchema).or(DriveTimeBreakSchema),
  'earliest_start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Earliest start of vehicle in seconds. It is recommended to use the unix timestamp.'),
  'end_address?': AddressSchema.describe(
    'If this is omitted AND return_to_depot is true then the vehicle needs to return to its start_address.',
  ),
  'latest_end?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Latest end of vehicle in seconds, i.e. the time the vehicle needs to be at its end location at latest.',
    ),
  'max_activities?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the maximum number of activities a vehicle can conduct.',
  ),
  'max_distance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the maximum distance (in meters) a vehicle can go.'),
  'max_driving_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Specifies the maximum drive time (in seconds) a vehicle/driver can go, i.e. the maximum time on the road (service and waiting times are not included here)',
    ),
  'max_jobs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the maximum number of jobs a vehicle can load.',
  ),
  'min_jobs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the minimum number of jobs a vehicle should load. This is a soft constraint, i.e. if it is not possible to fulfill “min_jobs”, we will still try to get as close as possible to this constraint.',
  ),
  'move_to_end_address?': type('boolean').describe(
    'Indicates whether a vehicle should be moved even though it has not been assigned any jobs.',
  ),
  'return_to_depot?': type('boolean').describe(
    "If it is false, the algorithm decides where to end the vehicle route. It ends in one of your customers' locations. The end is chosen such that it contributes to the overall objective function, e.g. min transport_time. If it is true, you can either specify a specific end location (which is then regarded as end depot) or you can leave it and the driver returns to its start location.",
  ),
  'skills?': type('string[]').describe(
    'Array of skills, i.e. array of string (not case sensitive).',
  ),
  start_address: AddressSchema,
  'type_id?': type('string').describe(
    'The type ID assigns a vehicle type to this vehicle. You can specify types in the array of vehicle types. If you omit the type ID, the default type is used. The default type is a `car` with a capacity of 0.',
  ),
  vehicle_id: type('string').describe(
    'Specifies the ID of the vehicle. Ids must be unique, i.e. if there are two vehicles with the same ID, an error is returned.',
  ),
})

export type Vehicle = typeof VehicleSchema.infer

export const RequestSchema = type({
  'algorithm?': AlgorithmSchema,
  'configuration?': ConfigurationSchema.describe('Specifies general configurations.'),
  'cost_matrices?': type(CostMatrixSchema)
    .array()
    .describe('Specifies your own tranport time and distance matrices.'),
  'objectives?': type(ObjectiveSchema)
    .array()
    .describe(
      'Specifies an objective function. The vehicle routing problem is solved in such a way that this objective function is minimized.',
    ),
  'relations?': type(type(JobRelationSchema).or(GroupRelationSchema))
    .array()
    .describe('Defines additional relationships between orders.'),
  'services?': type(ServiceSchema)
    .array()
    .describe(
      'Specifies the orders of the type "service". These are, for example, pick-ups, deliveries or other stops that are to be approached by the specified vehicles. Each of these orders contains only one location.',
    ),
  'shipments?': type(ShipmentSchema)
    .array()
    .describe(
      'Specifies the available shipments. Each shipment contains a pickup and a delivery stop, which must be processed one after the other.',
    ),
  'vehicle_types?': type(VehicleTypeSchema)
    .array()
    .describe('Specifies the available vehicle types. These types can be assigned to vehicles.'),
  'vehicles?': type(type(VehicleSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Specifies the available vehicles.'),
})

export type Request = typeof RequestSchema.infer

export const RoutePointSchema = type({ 'coordinates?': type(type({})).array(), 'type?': 'string' })

export type RoutePoint = typeof RoutePointSchema.infer

export const RouteSchema = type({
  'activities?': type(ActivitySchema).array().describe('Array of activities'),
  'completion_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Completion time of route in seconds'),
  'distance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Distance of route in meter'),
  'points?': type(RoutePointSchema).array().describe('Array of route planning points'),
  'preparation_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Preparation time of route in seconds'),
  'service_duration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Service duration of route in seconds'),
  'transport_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Transport time of route in seconds'),
  'vehicle_id?': type('string').describe('Id of vehicle that operates route'),
  'waiting_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Waiting time of route in seconds'),
})

export type Route = typeof RouteSchema.infer

export const SolutionSchema = type({
  'completion_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Overall completion time in seconds, i.e. the sum of each routes/drivers operation time.',
    ),
  'costs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'distance?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Overall distance travelled in meter, i.e. the sum of each route's transport distance",
  ),
  'max_operation_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Operation time of longest route in seconds.'),
  'no_unassigned?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of jobs that could not be assigned to final solution.',
  ),
  'no_vehicles?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of employed vehicles.',
  ),
  'preparation_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Overall preparation time in seconds.'),
  'routes?': type(RouteSchema).array().describe('An array of routes'),
  'service_duration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Overall service time in seconds.'),
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Use `transport_time` instead.'),
  'transport_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Overall time travelled in seconds, i.e. the sum of each route's transport time."),
  'unassigned?': type({
    'breaks?': type(type('string').describe('Id of unassigned breaks'))
      .array()
      .describe('An array of ids of unassigned breaks'),
    'details?': type(DetailSchema)
      .array()
      .describe('An array of details, i.e. reason for unassigned services or shipments'),
    'services?': type(type('string').describe('Id of unassigned service'))
      .array()
      .describe('An array of ids of unassigned services'),
    'shipments?': type(type('string').describe('Id of unassigned shipments'))
      .array()
      .describe('An array of ids of unassigned shipments'),
  }),
  'waiting_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Overall waiting time in seconds.'),
}).describe('Only available if status field indicates `finished`.')

export type Solution = typeof SolutionSchema.infer

export const ResponseSchema = type({
  'copyrights?': type(type('string').describe('Attribution')).array(),
  'processing_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Processing time in ms. If job is still waiting in queue, processing_time is 0'),
  'solution?': SolutionSchema,
  'status?': type("'waiting_in_queue' | 'processing' | 'finished'").describe(
    'Indicates the current status of the job',
  ),
  'waiting_time_in_queue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Waiting time in ms'),
})

export type Response = typeof ResponseSchema.infer

export const RouteRequestSchema = type({
  'algorithm?': type("'round_trip' | 'alternative_route'").describe(
    'Rather than looking for the shortest or fastest path, this lets you solve two different problems related to routing:\nWith `round_trip`, the route will get you back to where you started. This is meant for fun (think of\na bike trip), so we will add some randomness. This requires `ch.disable=true`.\nWith `alternative_route`, we give you not one but several routes that are close to optimal, but\nnot too similar to each other. You can control both of these features with additional parameters, see below.\n',
  ),
  'alternative_route.max_paths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If `algorithm=alternative_route`, this parameter sets the number of maximum paths which should be calculated. Increasing can lead to worse alternatives.\n',
  ),
  'alternative_route.max_share_factor?': type('number').describe(
    'If `algorithm=alternative_route`, this parameter specifies how similar an alternative route can be to the optimal route. Increasing can lead to worse alternatives.\n',
  ),
  'alternative_route.max_weight_factor?': type('number').describe(
    'If `algorithm=alternative_route`, this parameter sets the factor by which the alternatives routes can be longer than the optimal route. Increasing can lead to worse alternatives.\n',
  ),
  'avoid?': type('string').describe(
    'Specify which road classes and environments you would like to avoid.\nPossible values are `motorway`, `steps`, `track`, `toll`, `ferry`, `tunnel` and `bridge`.\nSeparate several values with `;`. Obviously not all the values make sense for all vehicle profiles e.g. `bike` is already forbidden on a `motorway`. Requires `ch.disable=true`.\n',
  ),
  'block_area?': type('string').describe(
    'Block road access via a point with the format `latitude,longitude`\nor an area defined by a circle `lat,lon,radius` or a rectangle `lat1,lon1,lat2,lon2`.\nSeparate several values with `;`. Requires `ch.disable=true`.\n',
  ),
  'calc_points?': type('boolean').describe(
    'If the points for the route should be calculated at all.\n',
  ),
  'ch.disable?': type('boolean').describe(
    'Use this parameter in combination with one or more parameters from below.\n',
  ),
  'curbsides?': type("'any' | 'right' | 'left'")
    .array()
    .describe(
      'Optional parameter. It specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. You need to specify this parameter for either none or all points. Only supported for motor vehicles and OpenStreetMap.',
    ),
  'debug?': type('boolean').describe('If `true`, the output will be formatted.\n'),
  'details?': type('string[]').describe(
    'Optional parameter to retrieve path details. You can request additional details for the route: `street_name`,\n`time`, `distance`, `max_speed`, `toll`, `road_class`, `road_class_link`, `road_access`, `road_environment`, `lanes`, and `surface`. Read more about the usage of path details [here](https://discuss.graphhopper.com/t/2539).\n',
  ),
  'elevation?': type('boolean').describe(
    'If `true`, a third coordinate, the altitude, is included with all positions in the response.\nThis changes the format of the `points` and `snapped_waypoints` fields of the response, in both their\nencodings. Unless you switch off the `points_encoded` parameter, you need special code on the\nclient side that can handle three-dimensional coordinates.\nA request can fail if the vehicle profile does not support elevation. See the features object for every vehicle profile.\n',
  ),
  'heading_penalty?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Time penalty in seconds for not obeying a specified heading. Requires `ch.disable=true`.\n',
  ),
  'headings?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Favour a heading direction for a certain point. Specify either one heading for the start point or as many as there are points.\nIn this case headings are associated by their order to the specific points. Headings are given as north based clockwise angle between 0 and 360 degree.\nThis parameter also influences the tour generated with `algorithm=round_trip` and forces the initial direction.  Requires `ch.disable=true`.\n',
    ),
  'instructions?': type('boolean').describe('If instructions should be calculated and returned\n'),
  'locale?': type('string').describe(
    'The locale of the resulting turn instructions. E.g. `pt_PT` for Portuguese or `de` for German.\n',
  ),
  'optimize?': type('string').describe(
    'Normally, the calculated route will visit the points in the order you specified them.\nIf you have more than two points, you can set this parameter to `"true"` and the points may be re-ordered to minimize the total travel time.\nKeep in mind that the limits on the number of locations of the Route Optimization API applies, and the request costs more credits.\n',
  ),
  'pass_through?': type('boolean').describe(
    'If `true`, u-turns are avoided at via-points with regard to the `heading_penalty`. Requires `ch.disable=true`.\n',
  ),
  'point_hints?': type('string[]').describe(
    'Optional parameter. Specifies a hint for each point in the `points` array to prefer a certain street for the closest location lookup. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
  ),
  'points?': type('number[][]').describe(
    'The points for the route in an array of `[longitude,latitude]`. For instance, if you want to calculate a route from point A to B to C\nthen you specify `points: [ [A_longitude, A_latitude], [B_longitude, B_latitude], [C_longitude, C_latitude]]\n',
  ),
  'points_encoded?': type('boolean').describe(
    'Allows changing the encoding of location data in the response. The default is polyline encoding, which is compact\nbut requires special client code to unpack. (We provide it in our JavaScript client library!)\nSet this parameter to `false` to switch the encoding to simple coordinate pairs like `[lon,lat]`, or `[lon,lat,elevation]`.\nSee the description of the response format for more information.\n',
  ),
  'round_trip.distance?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If `algorithm=round_trip`, this parameter configures approximative length of the resulting round trip. Requires `ch.disable=true`.\n',
  ),
  'round_trip.seed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'If `algorithm=round_trip`, this sets the random seed. Change this to get a different tour for each value.\n',
    ),
  'snap_preventions?': type('string[]').describe(
    'Optional parameter to avoid snapping to a certain road class or road environment. Current supported values `motorway`, `trunk`, `ferry`, `tunnel`, `bridge` and `ford`',
  ),
  'vehicle?': type(VehicleProfileIdSchema).and(
    type('unknown').describe(
      'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
    ),
  ),
  'weighting?': type('string').describe(
    "Determines the way the ''best'' route is calculated. Default is `fastest`. Other options are `shortest` (e.g. for `vehicle=foot` or `bike`) and `short_fastest` which finds a reasonable balance between `shortest` and `fastest`. Requires `ch.disable=true`.\n",
  ),
})

export type RouteRequest = typeof RouteRequestSchema.infer

export const RouteResponsePathSchema = type({
  'ascend?': type('number').describe('The total ascent, in meters.\n'),
  'bbox?': type('number[]').describe(
    'The bounding box of the route geometry. Format: `[minLon, minLat, maxLon, maxLat]`.\n',
  ),
  'descend?': type('number').describe('The total descent, in meters.\n'),
  'details?': type({}).describe(
    'Details, as requested with the `details` parameter. Consider the value `{"street_name": [[0,2,"Frankfurter Straße"],[2,6,"Zollweg"]]}`.\nIn this example, the route uses two streets: The first, Frankfurter Straße, is\nused between `points[0]` and `points[2]`, and the second, Zollweg, between `points[2]` and `points[6]`.\nSee [here](https://discuss.graphhopper.com/t/2539) for discussion.\n',
  ),
  'distance?': type('number').describe(
    "The total distance, in meters. To get this information for one 'leg' please read [this blog post](https://www.graphhopper.com/blog/2019/11/28/routing-api-using-path-details/).\n",
  ),
  'instructions?': type(
    type({
      'distance?': type('number').describe('The distance for this instruction, in meters.\n'),
      'exit_number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Only available for roundabout instructions (sign is 6). The count of exits at which the route leaves the roundabout.\n',
      ),
      'interval?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe(
          'Two indices into `points`, referring to the beginning and the end of the segment of the route\nthis instruction refers to.\n',
        ),
      'sign?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'A number which specifies the sign to show:\n\n| sign | description  |\n|---|---|\n|-98| an U-turn without the knowledge if it is a right or left U-turn |\n| -8| a left U-turn |\n| -7| keep left |\n| -6| **not yet used**: leave roundabout |\n| -3| turn sharp left |\n| -2| turn left |\n| -1| turn slight left |\n|  0| continue on street |\n|  1| turn slight right |\n|  2| turn right |\n|  3| turn sharp right |\n|  4| the finish instruction before the last point |\n|  5| the instruction before a via point |\n|  6| the instruction before entering a roundabout |\n|  7| keep right |\n|  8| a right U-turn |\n|  *| **For future compatibility** it is important that all clients are able to handle also unknown instruction sign numbers\n',
      ),
      'street_name?': type('string').describe(
        'The name of the street to turn onto in order to follow the route.\n',
      ),
      'text?': type('string').describe(
        'A description what the user has to do in order to follow the route. The language depends on the locale parameter.\n',
      ),
      'time?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The duration for this instruction, in milliseconds.\n',
      ),
      'turn_angle?': type('number').describe(
        'Only available for roundabout instructions (sign is 6). The radian of the route within the roundabout `0 < r < 2*PI` for clockwise and\n`-2*PI < r < 0` for counterclockwise turns.\n',
      ),
    }),
  )
    .array()
    .describe(
      'The instructions for this route. This feature is under active development, and our instructions can sometimes be misleading,\nso be mindful when using them for navigation.\n',
    ),
  'points?': type(
    type('unknown').describe(
      'The geometry of the route. The format depends on the value of `points_encoded`.\n',
    ),
  ).and(type(EncodedLineStringSchema).or(LineStringSchema)),
  'points_encoded?': type('boolean').describe(
    'Whether the `points` and `snapped_waypoints` fields are polyline-encoded strings rather than JSON arrays\nof coordinates. See the field description for more information on the two formats.\n',
  ),
  'points_order?': type('number.integer[]').describe(
    'An array of indices (zero-based), specifiying the order in which the input points are visited.\nOnly present if the `optimize` parameter was used.\n',
  ),
  'snapped_waypoints?': type(
    type('unknown').describe(
      'The snapped input points. The format depends on the value of `points_encoded`.\n',
    ),
  ).and(type(EncodedLineStringSchema).or(LineStringSchema)),
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The total travel time, in milliseconds. To get this information for one 'leg' please read [this blog post](https://www.graphhopper.com/blog/2019/11/28/routing-api-using-path-details/).\n",
    ),
})

export type RouteResponsePath = typeof RouteResponsePathSchema.infer

export const RouteResponseSchema = type({
  'info?': ResponseInfoSchema,
  'paths?': type(RouteResponsePathSchema).array(),
})

export type RouteResponse = typeof RouteResponseSchema.infer

export const SymmetricalMatrixRequestSchema = type({
  'curbsides?': type('string[]').describe(
    'Optional parameter. It specifies on which side a point should be relative to the driver when she leaves/arrives at a start/target/via point. You need to specify this parameter for either none or all points. Only supported for motor vehicles and OpenStreetMap.',
  ),
  'fail_fast?': type('boolean').describe(
    'Specifies whether or not the matrix calculation should return with an error as soon as possible in case some points cannot be found or some points are not connected. If set to `false` the time/weight/distance matrix will be calculated for all valid points and contain the `null` value for all entries that could not be calculated. The `hint` field of the response will also contain additional information about what went wrong (see its documentation).',
  ),
  'out_arrays?': type('string[]').describe(
    'Specifies which matrices should be included in the response. Specify one or more of the following options `weights`, `times`, `distances`. The units of the entries of `distances` are meters, of `times` are seconds and of `weights` is arbitrary and it can differ for different vehicles or versions of this API.',
  ),
  'point_hints?': type('string[]').describe(
    'Optional parameter. Specifies a hint for each point in the `points` array to prefer a certain street for the closest location lookup. E.g. if there is an address or house with two or more neighboring streets you can control for which street the closest location is looked up.',
  ),
  'points?': type('number[][]').describe(
    'Specify multiple points for which the weight-, route-, time- or distance-matrix should be calculated as follows: `[longitude,latitude]`. In this case the origins are identical to the destinations. Thus, if there are N points, NxN entries are calculated. The order of the point parameter is important. Specify at least three points. Cannot be used together with `from_point` or `to_point.`.',
  ),
  'snap_preventions?': type('string[]').describe(
    'Optional parameter to avoid snapping to a certain road class or road environment. Current supported values `motorway`, `trunk`, `ferry`, `tunnel`, `bridge` and `ford`',
  ),
  'turn_costs?': type('boolean').describe(
    'Specifies if turn restrictions should be considered. Enabling this option increases the matrix computation time. Only supported for motor vehicles and OpenStreetMap.',
  ),
  'vehicle?': type(VehicleProfileIdSchema).and(
    type('unknown').describe(
      'The vehicle profile for which the route should be calculated. Other vehicles are listed [here](#section/Map-Data-and-Routing-Profiles/OpenStreetMap) for the details.',
    ),
  ),
})

export type SymmetricalMatrixRequest = typeof SymmetricalMatrixRequestSchema.infer

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const postClusterHandler = defineHandler({
  json: { '~standard': ClusterRequestSchema['~standard'] },
  response: { '~standard': ClusterResponseSchema['~standard'] },
})

export const postClusterCalculateHandler = defineHandler({
  json: { '~standard': ClusterRequestSchema['~standard'] },
  response: { '~standard': JobIdSchema['~standard'] },
})

export const getClusterSolutionJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  response: { '~standard': ClusterResponseSchema['~standard'] },
})

export const getGeocodeHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'locale?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'point?': 'string',
      'provider?': 'string',
    })['~standard'],
  },
  response: { '~standard': GeocodingResponseSchema['~standard'] },
})

export const getIsochroneHandler = defineHandler({
  query: {
    '~standard': type({
      point: 'string',
      'time_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'distance_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'vehicle?': VehicleProfileIdSchema,
      'buckets?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reverse_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'weighting?': "'fastest' | 'shortest'",
    })['~standard'],
  },
  response: { '~standard': IsochroneResponseSchema['~standard'] },
})

export const postMatchHandler = defineHandler({
  query: {
    '~standard': type({
      'gps_accuracy?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'vehicle?': 'string',
    })['~standard'],
  },
  response: { '~standard': RouteResponseSchema['~standard'] },
})

export const getMatrixHandler = defineHandler({
  query: {
    '~standard': type({
      'point?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_point?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'to_point?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'point_hint?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_point_hint?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'to_point_hint?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'snap_prevention?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'curbside?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'any' | 'right' | 'left'").array(),
      ),
      'from_curbside?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'any' | 'right' | 'left'").array(),
      ),
      'to_curbside?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'any' | 'right' | 'left'").array(),
      ),
      'out_array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'vehicle?': VehicleProfileIdSchema,
      'fail_fast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'turn_costs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MatrixResponseSchema['~standard'] },
})

export const postMatrixHandler = defineHandler({
  json: { '~standard': type(MatrixRequestSchema).or(SymmetricalMatrixRequestSchema)['~standard'] },
  response: { '~standard': MatrixResponseSchema['~standard'] },
})

export const postMatrixCalculateHandler = defineHandler({
  json: { '~standard': type(MatrixRequestSchema).or(SymmetricalMatrixRequestSchema)['~standard'] },
  response: { '~standard': JobIdSchema['~standard'] },
})

export const getMatrixSolutionJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  response: { '~standard': MatrixResponseSchema['~standard'] },
})

export const getRouteHandler = defineHandler({
  query: {
    '~standard': type({
      point: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'point_hint?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'snap_prevention?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'vehicle?': VehicleProfileIdSchema,
      'curbside?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'any' | 'right' | 'left'").array(),
      ),
      'turn_costs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'locale?': 'string',
      'elevation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'details?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'optimize?': 'string',
      'instructions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'calc_points?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'points_encoded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ch.disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'weighting?': 'string',
      'heading?': type('unknown').pipe(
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
      'heading_penalty?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pass_through?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'block_area?': 'string',
      'avoid?': 'string',
      'algorithm?': "'round_trip' | 'alternative_route'",
      'round_trip.distance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'round_trip.seed?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'alternative_route.max_paths?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'alternative_route.max_weight_factor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternative_route.max_share_factor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': RouteResponseSchema['~standard'] },
})

export const postRouteHandler = defineHandler({
  json: { '~standard': RouteRequestSchema['~standard'] },
  response: { '~standard': RouteResponseSchema['~standard'] },
})

export const getRouteInfoHandler = defineHandler({
  response: { '~standard': InfoResponseSchema['~standard'] },
})

export const postVrpHandler = defineHandler({
  json: { '~standard': RequestSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

export const postVrpOptimizeHandler = defineHandler({
  json: { '~standard': RequestSchema['~standard'] },
  response: { '~standard': JobIdSchema['~standard'] },
})

export const getVrpSolutionJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})
