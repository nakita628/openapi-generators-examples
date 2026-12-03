import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleMapsPlayablelocationsV3ImpressionSchema = v.pipe(
  v.partial(
    v.object({
      gameObjectType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An arbitrary, developer-defined type identifier for each type of game object used in your game. Since players interact with differ types of game objects in different ways, this field allows you to segregate impression data by type for analysis. You should assign a unique `game_object_type` ID to represent a distinct type of game object in your game. For example, 1=monster location, 2=powerup location.',
        ),
      ),
      impressionType: v.pipe(
        v.picklist(['IMPRESSION_TYPE_UNSPECIFIED', 'PRESENTED', 'INTERACTED']),
        v.description('Required. The type of impression event.'),
      ),
      locationName: v.pipe(
        v.string(),
        v.description('Required. The name of the playable location.'),
      ),
    }),
  ),
  v.description('Encapsulates impression event details.'),
)

export type GoogleMapsPlayablelocationsV3Impression = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3ImpressionSchema
>

export const GoogleMapsUnityClientInfoSchema = v.pipe(
  v.partial(
    v.object({
      apiClient: v.pipe(
        v.string(),
        v.description(
          'API client name and version. For example, the SDK calling the API. The exact format is up to the client.',
        ),
      ),
      applicationId: v.pipe(
        v.string(),
        v.description(
          'Application ID, such as the package name on Android and the bundle identifier on iOS platforms.',
        ),
      ),
      applicationVersion: v.pipe(
        v.string(),
        v.description(
          'Application version number, such as "1.2.3". The exact format is application-dependent.',
        ),
      ),
      deviceModel: v.pipe(
        v.string(),
        v.description(
          'Device model as reported by the device. The exact format is platform-dependent.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language code (in BCP-47 format) indicating the UI language of the client. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
        ),
      ),
      operatingSystem: v.pipe(
        v.string(),
        v.description(
          'Operating system name and version as reported by the OS. For example, "Mac OS X 10.10.4". The exact format is platform-dependent.',
        ),
      ),
      operatingSystemBuild: v.pipe(
        v.string(),
        v.description(
          'Build number/version of the operating system. e.g., the contents of android.os.Build.ID in Android, or the contents of sysctl "kern.osversion" in iOS.',
        ),
      ),
      platform: v.pipe(
        v.picklist([
          'PLATFORM_UNSPECIFIED',
          'EDITOR',
          'MAC_OS',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'IOS',
          'WEB_GL',
        ]),
        v.description('Platform where the application is running.'),
      ),
    }),
  ),
  v.description('Client information.'),
)

export type GoogleMapsUnityClientInfo = v.InferOutput<typeof GoogleMapsUnityClientInfoSchema>

export const GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientInfo: v.pipe(
        GoogleMapsUnityClientInfoSchema,
        v.description(
          'Required. Information about the client device. For example, device model and operating system.',
        ),
      ),
      impressions: v.pipe(
        v.array(GoogleMapsPlayablelocationsV3ImpressionSchema),
        v.description(
          'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
        ),
      ),
    }),
  ),
  v.description('A request for logging impressions.'),
)

export type GoogleMapsPlayablelocationsV3LogImpressionsRequest = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema
>

export const GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A response for the LogImpressions method. This method returns no data upon success.',
  ),
)

export type GoogleMapsPlayablelocationsV3LogImpressionsResponse = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema
>

export const GoogleMapsPlayablelocationsV3PlayerReportSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language code (in BCP-47 format) indicating the language of the freeform description provided in `reason_details`. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
        ),
      ),
      locationName: v.pipe(
        v.string(),
        v.description('Required. The name of the playable location.'),
      ),
      reasonDetails: v.pipe(
        v.string(),
        v.description(
          'Required. A free-form description detailing why the playable location is considered bad.',
        ),
      ),
      reasons: v.pipe(
        v.array(
          v.picklist([
            'BAD_LOCATION_REASON_UNSPECIFIED',
            'OTHER',
            'NOT_PEDESTRIAN_ACCESSIBLE',
            'NOT_OPEN_TO_PUBLIC',
            'PERMANENTLY_CLOSED',
            'TEMPORARILY_INACCESSIBLE',
          ]),
        ),
        v.description(
          'Required. One or more reasons why this playable location is considered bad.',
        ),
      ),
    }),
  ),
  v.description(
    'A report submitted by a player about a playable location that is considered inappropriate for use in the game.',
  ),
)

export type GoogleMapsPlayablelocationsV3PlayerReport = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3PlayerReportSchema
>

export const GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientInfo: v.pipe(
        GoogleMapsUnityClientInfoSchema,
        v.description(
          'Required. Information about the client device (for example, device model and operating system).',
        ),
      ),
      playerReports: v.pipe(
        v.array(GoogleMapsPlayablelocationsV3PlayerReportSchema),
        v.description(
          'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
        ),
      ),
    }),
  ),
  v.description("A request for logging your player's bad location reports."),
)

export type GoogleMapsPlayablelocationsV3LogPlayerReportsRequest = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema
>

export const GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A response for the LogPlayerReports method. This method returns no data upon success.',
  ),
)

export type GoogleMapsPlayablelocationsV3LogPlayerReportsResponse = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema
>

export const GoogleMapsPlayablelocationsV3SampleAreaFilterSchema = v.pipe(
  v.partial(
    v.object({
      s2CellId: v.pipe(
        v.string(),
        v.description(
          'Required. The S2 cell ID of the area you want. This must be between cell level 11 and 14 (inclusive). S2 cells are 64-bit integers that identify areas on the Earth. They are hierarchical, and can therefore be used for spatial indexing. The S2 geometry library is available in a number of languages: * [C++](https://github.com/google/s2geometry) * [Java](https://github.com/google/s2-geometry-library-java) * [Go](https://github.com/golang/geo) * [Python](https://github.com/google/s2geometry/tree/master/src/python)',
        ),
      ),
    }),
  ),
  v.description('Specifies the area to search for playable locations.'),
)

export type GoogleMapsPlayablelocationsV3SampleAreaFilter = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SampleAreaFilterSchema
>

export const GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      minSpacingMeters: v.pipe(
        v.number(),
        v.description(
          'Required. The minimum spacing between any two playable locations, measured in meters. The minimum value is 30. The maximum value is 1000. Inputs will be rounded up to the next 10 meter interval. The default value is 200m. Set this field to remove tight clusters of playable locations. Note: The spacing is a greedy algorithm. It optimizes for selecting the highest ranking locations first, not to maximize the number of locations selected. Consider the following scenario: * Rank: A: 2, B: 1, C: 3. * Distance: A--200m--B--200m--C If spacing=250, it will pick the highest ranked location [B], not [A, C]. Note: Spacing works within the game object type itself, as well as the previous ones. Suppose three game object types, each with the following spacing: * X: 400m, Y: undefined, Z: 200m. 1. Add locations for X, within 400m of each other. 2. Add locations for Y, without any spacing. 3. Finally, add locations for Z within 200m of each other as well X and Y. The distance diagram between those locations end up as: * From->To. * X->X: 400m * Y->X, Y->Y: unspecified. * Z->X, Z->Y, Z->Z: 200m.',
        ),
      ),
      pointType: v.pipe(
        v.picklist(['POINT_TYPE_UNSPECIFIED', 'CENTER_POINT', 'SNAPPED_POINT']),
        v.description(
          'Specifies whether the minimum spacing constraint applies to the center-point or to the snapped point of playable locations. The default value is `CENTER_POINT`. If a snapped point is not available for a playable location, its center-point is used instead. Set this to the point type used in your game.',
        ),
      ),
    }),
  ),
  v.description('A set of options that specifies the separation between playable locations.'),
)

export type GoogleMapsPlayablelocationsV3SampleSpacingOptions = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema
>

export const GoogleMapsPlayablelocationsV3SampleFilterSchema = v.pipe(
  v.partial(
    v.object({
      includedTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Restricts the set of playable locations to just the [types](/maps/documentation/gaming/tt/types) that you want.',
        ),
      ),
      maxLocationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the maximum number of playable locations to return. This value must not be greater than 1000. The default value is 100. Only the top-ranking playable locations are returned.',
        ),
      ),
      spacing: v.pipe(
        GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema,
        v.description(
          'A set of options that control the spacing between playable locations. By default the minimum distance between locations is 200m.',
        ),
      ),
    }),
  ),
  v.description('Specifies the filters to use when searching for playable locations.'),
)

export type GoogleMapsPlayablelocationsV3SampleFilter = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SampleFilterSchema
>

export const GoogleMapsPlayablelocationsV3SampleCriterionSchema = v.pipe(
  v.partial(
    v.object({
      fieldsToReturn: v.pipe(
        v.string(),
        v.description(
          'Specifies which `PlayableLocation` fields are returned. `name` (which is used for logging impressions), `center_point` and `place_id` (or `plus_code`) are always returned. The following fields are omitted unless you specify them here: * snapped_point * types Note: The more fields you include, the more expensive in terms of data and associated latency your query will be.',
        ),
      ),
      filter: v.pipe(
        GoogleMapsPlayablelocationsV3SampleFilterSchema,
        v.description(
          'Specifies filtering options, and specifies what will be included in the result set.',
        ),
      ),
      gameObjectType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. An arbitrary, developer-defined identifier of the type of game object that the playable location is used for. This field allows you to specify criteria per game object type when searching for playable locations. You should assign a unique `game_object_type` ID across all `request_criteria` to represent a distinct type of game object. For example, 1=monster location, 2=powerup location. The response contains a map.',
        ),
      ),
    }),
  ),
  v.description('Encapsulates a filter criterion for searching for a set of playable locations.'),
)

export type GoogleMapsPlayablelocationsV3SampleCriterion = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SampleCriterionSchema
>

export const GoogleTypeLatLngSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
      ),
    }),
  ),
  v.description(
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  ),
)

export type GoogleTypeLatLng = v.InferOutput<typeof GoogleTypeLatLngSchema>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema = v.pipe(
  v.partial(
    v.object({
      centerPoint: v.pipe(
        GoogleTypeLatLngSchema,
        v.description(
          'Required. The latitude and longitude associated with the center of the playable location. By default, the set of playable locations returned from SamplePlayableLocations use center-point coordinates.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Required. The name of this playable location.')),
      placeId: v.pipe(
        v.string(),
        v.description('A [place ID] (https://developers.google.com/places/place-id)'),
      ),
      plusCode: v.pipe(v.string(), v.description('A [plus code] (http://openlocationcode.com)')),
      snappedPoint: v.pipe(
        GoogleTypeLatLngSchema,
        v.description(
          "The playable location's coordinates, snapped to the sidewalk of the nearest road, if a nearby road exists.",
        ),
      ),
      types: v.pipe(
        v.array(v.string()),
        v.description(
          'A collection of [Playable Location Types](/maps/documentation/gaming/tt/types) for this playable location. The first type in the collection is the primary type. Type information might not be available for all playable locations.',
        ),
      ),
    }),
  ),
  v.description('A geographical point suitable for placing game objects in location-based games.'),
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocation = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema),
        v.description('A list of playable locations for this game object type.'),
      ),
    }),
  ),
  v.description('A list of PlayableLocation objects that satisfies a single Criterion.'),
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationList = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      areaFilter: v.pipe(
        GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
        v.description('Required. Specifies the area to search within for playable locations.'),
      ),
      criteria: v.pipe(
        v.array(GoogleMapsPlayablelocationsV3SampleCriterionSchema),
        v.description(
          'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
        ),
      ),
    }),
  ),
  v.description(
    ' Life of a query: - When a game starts in a new location, your game server issues a SamplePlayableLocations request. The request specifies the S2 cell, and contains one or more "criteria" for filtering: - Criterion 0: i locations for long-lived bases, or level 0 monsters, or... - Criterion 1: j locations for short-lived bases, or level 1 monsters, ... - Criterion 2: k locations for random objects. - etc (up to 5 criterion may be specified). `PlayableLocationList` will then contain mutually exclusive lists of `PlayableLocation` objects that satisfy each of the criteria. Think of it as a collection of real-world locations that you can then associate with your game state. Note: These points are impermanent in nature. E.g, parks can close, and places can be removed. The response specifies how long you can expect the playable locations to last. Once they expire, you should query the `samplePlayableLocations` API again to get a fresh view of the real world.',
  ),
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequest = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locationsPerGameObjectType: v.pipe(
        v.record(v.string(), GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema),
        v.description(
          'Each PlayableLocation object corresponds to a game_object_type specified in the request.',
        ),
      ),
      ttl: v.pipe(
        v.string(),
        v.description(
          'Required. Specifies the "time-to-live" for the set of playable locations. You can use this value to determine how long to cache the set of playable locations. After this length of time, your back-end game server should issue a new SamplePlayableLocations request to get a fresh set of playable locations (because for example, they might have been removed, a park might have closed for the day, a business might have closed permanently).',
        ),
      ),
    }),
  ),
  v.description(' Response for the SamplePlayableLocations method.'),
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponse = v.InferOutput<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const postV3LogImpressionsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema,
  response: GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
})

export const postV3LogPlayerReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema,
  response: GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
})

export const postV3SamplePlayableLocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema,
  response: GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
})
