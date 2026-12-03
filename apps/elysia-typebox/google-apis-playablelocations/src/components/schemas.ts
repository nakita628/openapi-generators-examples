import { t } from 'elysia'

export const GoogleMapsPlayablelocationsV3ImpressionSchema = t.Object(
  {
    gameObjectType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An arbitrary, developer-defined type identifier for each type of game object used in your game. Since players interact with differ types of game objects in different ways, this field allows you to segregate impression data by type for analysis. You should assign a unique `game_object_type` ID to represent a distinct type of game object in your game. For example, 1=monster location, 2=powerup location.',
      }),
    ),
    impressionType: t.Optional(
      t.UnionEnum(['IMPRESSION_TYPE_UNSPECIFIED', 'PRESENTED', 'INTERACTED'], {
        description: 'Required. The type of impression event.',
        default: undefined,
      }),
    ),
    locationName: t.Optional(
      t.String({ description: 'Required. The name of the playable location.' }),
    ),
  },
  { description: 'Encapsulates impression event details.' },
)

export const GoogleMapsUnityClientInfoSchema = t.Object(
  {
    apiClient: t.Optional(
      t.String({
        description:
          'API client name and version. For example, the SDK calling the API. The exact format is up to the client.',
      }),
    ),
    applicationId: t.Optional(
      t.String({
        description:
          'Application ID, such as the package name on Android and the bundle identifier on iOS platforms.',
      }),
    ),
    applicationVersion: t.Optional(
      t.String({
        description:
          'Application version number, such as "1.2.3". The exact format is application-dependent.',
      }),
    ),
    deviceModel: t.Optional(
      t.String({
        description:
          'Device model as reported by the device. The exact format is platform-dependent.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Language code (in BCP-47 format) indicating the UI language of the client. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    operatingSystem: t.Optional(
      t.String({
        description:
          'Operating system name and version as reported by the OS. For example, "Mac OS X 10.10.4". The exact format is platform-dependent.',
      }),
    ),
    operatingSystemBuild: t.Optional(
      t.String({
        description:
          'Build number/version of the operating system. e.g., the contents of android.os.Build.ID in Android, or the contents of sysctl "kern.osversion" in iOS.',
      }),
    ),
    platform: t.Optional(
      t.UnionEnum(
        [
          'PLATFORM_UNSPECIFIED',
          'EDITOR',
          'MAC_OS',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'IOS',
          'WEB_GL',
        ],
        { description: 'Platform where the application is running.', default: undefined },
      ),
    ),
  },
  { description: 'Client information.' },
)

export const GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema = t.Object(
  {
    clientInfo: t.Optional(GoogleMapsUnityClientInfoSchema),
    impressions: t.Optional(
      t.Array(GoogleMapsPlayablelocationsV3ImpressionSchema, {
        description:
          'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
      }),
    ),
  },
  { description: 'A request for logging impressions.' },
)

export const GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema = t.Object(
  {},
  {
    description:
      'A response for the LogImpressions method. This method returns no data upon success.',
  },
)

export const GoogleMapsPlayablelocationsV3PlayerReportSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'Language code (in BCP-47 format) indicating the language of the freeform description provided in `reason_details`. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    locationName: t.Optional(
      t.String({ description: 'Required. The name of the playable location.' }),
    ),
    reasonDetails: t.Optional(
      t.String({
        description:
          'Required. A free-form description detailing why the playable location is considered bad.',
      }),
    ),
    reasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'BAD_LOCATION_REASON_UNSPECIFIED',
            'OTHER',
            'NOT_PEDESTRIAN_ACCESSIBLE',
            'NOT_OPEN_TO_PUBLIC',
            'PERMANENTLY_CLOSED',
            'TEMPORARILY_INACCESSIBLE',
          ],
          { default: undefined },
        ),
        {
          description:
            'Required. One or more reasons why this playable location is considered bad.',
        },
      ),
    ),
  },
  {
    description:
      'A report submitted by a player about a playable location that is considered inappropriate for use in the game.',
  },
)

export const GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema = t.Object(
  {
    clientInfo: t.Optional(GoogleMapsUnityClientInfoSchema),
    playerReports: t.Optional(
      t.Array(GoogleMapsPlayablelocationsV3PlayerReportSchema, {
        description:
          'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
      }),
    ),
  },
  { description: "A request for logging your player's bad location reports." },
)

export const GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema = t.Object(
  {},
  {
    description:
      'A response for the LogPlayerReports method. This method returns no data upon success.',
  },
)

export const GoogleMapsPlayablelocationsV3SampleAreaFilterSchema = t.Object(
  {
    s2CellId: t.Optional(
      t.String({
        description:
          'Required. The S2 cell ID of the area you want. This must be between cell level 11 and 14 (inclusive). S2 cells are 64-bit integers that identify areas on the Earth. They are hierarchical, and can therefore be used for spatial indexing. The S2 geometry library is available in a number of languages: * [C++](https://github.com/google/s2geometry) * [Java](https://github.com/google/s2-geometry-library-java) * [Go](https://github.com/golang/geo) * [Python](https://github.com/google/s2geometry/tree/master/src/python)',
      }),
    ),
  },
  { description: 'Specifies the area to search for playable locations.' },
)

export const GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema = t.Object(
  {
    minSpacingMeters: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The minimum spacing between any two playable locations, measured in meters. The minimum value is 30. The maximum value is 1000. Inputs will be rounded up to the next 10 meter interval. The default value is 200m. Set this field to remove tight clusters of playable locations. Note: The spacing is a greedy algorithm. It optimizes for selecting the highest ranking locations first, not to maximize the number of locations selected. Consider the following scenario: * Rank: A: 2, B: 1, C: 3. * Distance: A--200m--B--200m--C If spacing=250, it will pick the highest ranked location [B], not [A, C]. Note: Spacing works within the game object type itself, as well as the previous ones. Suppose three game object types, each with the following spacing: * X: 400m, Y: undefined, Z: 200m. 1. Add locations for X, within 400m of each other. 2. Add locations for Y, without any spacing. 3. Finally, add locations for Z within 200m of each other as well X and Y. The distance diagram between those locations end up as: * From->To. * X->X: 400m * Y->X, Y->Y: unspecified. * Z->X, Z->Y, Z->Z: 200m.',
      }),
    ),
    pointType: t.Optional(
      t.UnionEnum(['POINT_TYPE_UNSPECIFIED', 'CENTER_POINT', 'SNAPPED_POINT'], {
        description:
          'Specifies whether the minimum spacing constraint applies to the center-point or to the snapped point of playable locations. The default value is `CENTER_POINT`. If a snapped point is not available for a playable location, its center-point is used instead. Set this to the point type used in your game.',
        default: undefined,
      }),
    ),
  },
  { description: 'A set of options that specifies the separation between playable locations.' },
)

export const GoogleMapsPlayablelocationsV3SampleFilterSchema = t.Object(
  {
    includedTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Restricts the set of playable locations to just the [types](/maps/documentation/gaming/tt/types) that you want.',
      }),
    ),
    maxLocationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the maximum number of playable locations to return. This value must not be greater than 1000. The default value is 100. Only the top-ranking playable locations are returned.',
      }),
    ),
    spacing: t.Optional(GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema),
  },
  { description: 'Specifies the filters to use when searching for playable locations.' },
)

export const GoogleMapsPlayablelocationsV3SampleCriterionSchema = t.Object(
  {
    fieldsToReturn: t.Optional(
      t.String({
        description:
          'Specifies which `PlayableLocation` fields are returned. `name` (which is used for logging impressions), `center_point` and `place_id` (or `plus_code`) are always returned. The following fields are omitted unless you specify them here: * snapped_point * types Note: The more fields you include, the more expensive in terms of data and associated latency your query will be.',
      }),
    ),
    filter: t.Optional(GoogleMapsPlayablelocationsV3SampleFilterSchema),
    gameObjectType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. An arbitrary, developer-defined identifier of the type of game object that the playable location is used for. This field allows you to specify criteria per game object type when searching for playable locations. You should assign a unique `game_object_type` ID across all `request_criteria` to represent a distinct type of game object. For example, 1=monster location, 2=powerup location. The response contains a map.',
      }),
    ),
  },
  { description: 'Encapsulates a filter criterion for searching for a set of playable locations.' },
)

export const GoogleTypeLatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema = t.Object(
  {
    centerPoint: t.Optional(GoogleTypeLatLngSchema),
    name: t.Optional(t.String({ description: 'Required. The name of this playable location.' })),
    placeId: t.Optional(
      t.String({ description: 'A [place ID] (https://developers.google.com/places/place-id)' }),
    ),
    plusCode: t.Optional(t.String({ description: 'A [plus code] (http://openlocationcode.com)' })),
    snappedPoint: t.Optional(GoogleTypeLatLngSchema),
    types: t.Optional(
      t.Array(t.String(), {
        description:
          'A collection of [Playable Location Types](/maps/documentation/gaming/tt/types) for this playable location. The first type in the collection is the primary type. Type information might not be available for all playable locations.',
      }),
    ),
  },
  {
    description: 'A geographical point suitable for placing game objects in location-based games.',
  },
)

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema, {
        description: 'A list of playable locations for this game object type.',
      }),
    ),
  },
  { description: 'A list of PlayableLocation objects that satisfies a single Criterion.' },
)

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema = t.Object(
  {
    areaFilter: t.Optional(GoogleMapsPlayablelocationsV3SampleAreaFilterSchema),
    criteria: t.Optional(
      t.Array(GoogleMapsPlayablelocationsV3SampleCriterionSchema, {
        description:
          'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
      }),
    ),
  },
  {
    description:
      ' Life of a query: - When a game starts in a new location, your game server issues a SamplePlayableLocations request. The request specifies the S2 cell, and contains one or more "criteria" for filtering: - Criterion 0: i locations for long-lived bases, or level 0 monsters, or... - Criterion 1: j locations for short-lived bases, or level 1 monsters, ... - Criterion 2: k locations for random objects. - etc (up to 5 criterion may be specified). `PlayableLocationList` will then contain mutually exclusive lists of `PlayableLocation` objects that satisfy each of the criteria. Think of it as a collection of real-world locations that you can then associate with your game state. Note: These points are impermanent in nature. E.g, parks can close, and places can be removed. The response specifies how long you can expect the playable locations to last. Once they expire, you should query the `samplePlayableLocations` API again to get a fresh view of the real world.',
  },
)

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema = t.Object(
  {
    locationsPerGameObjectType: t.Optional(
      t.Record(t.String(), GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema, {
        description:
          'Each PlayableLocation object corresponds to a game_object_type specified in the request.',
      }),
    ),
    ttl: t.Optional(
      t.String({
        description:
          'Required. Specifies the "time-to-live" for the set of playable locations. You can use this value to determine how long to cache the set of playable locations. After this length of time, your back-end game server should issue a new SamplePlayableLocations request to get a fresh set of playable locations (because for example, they might have been removed, a park might have closed for the day, a business might have closed permanently).',
      }),
    ),
  },
  { description: ' Response for the SamplePlayableLocations method.' },
)
