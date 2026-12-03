import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleMapsPlayablelocationsV3ImpressionSchema = Type.Object(
  {
    gameObjectType: Type.Optional(
      Type.Integer({
        description:
          'An arbitrary, developer-defined type identifier for each type of game object used in your game. Since players interact with differ types of game objects in different ways, this field allows you to segregate impression data by type for analysis. You should assign a unique `game_object_type` ID to represent a distinct type of game object in your game. For example, 1=monster location, 2=powerup location.',
      }),
    ),
    impressionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPRESSION_TYPE_UNSPECIFIED'),
          Type.Literal('PRESENTED'),
          Type.Literal('INTERACTED'),
        ],
        { description: 'Required. The type of impression event.' },
      ),
    ),
    locationName: Type.Optional(
      Type.String({ description: 'Required. The name of the playable location.' }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3Impression',
    description: 'Encapsulates impression event details.',
  },
)

export type GoogleMapsPlayablelocationsV3Impression = Static<
  typeof GoogleMapsPlayablelocationsV3ImpressionSchema
>

export const GoogleMapsUnityClientInfoSchema = Type.Object(
  {
    apiClient: Type.Optional(
      Type.String({
        description:
          'API client name and version. For example, the SDK calling the API. The exact format is up to the client.',
      }),
    ),
    applicationId: Type.Optional(
      Type.String({
        description:
          'Application ID, such as the package name on Android and the bundle identifier on iOS platforms.',
      }),
    ),
    applicationVersion: Type.Optional(
      Type.String({
        description:
          'Application version number, such as "1.2.3". The exact format is application-dependent.',
      }),
    ),
    deviceModel: Type.Optional(
      Type.String({
        description:
          'Device model as reported by the device. The exact format is platform-dependent.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language code (in BCP-47 format) indicating the UI language of the client. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    operatingSystem: Type.Optional(
      Type.String({
        description:
          'Operating system name and version as reported by the OS. For example, "Mac OS X 10.10.4". The exact format is platform-dependent.',
      }),
    ),
    operatingSystemBuild: Type.Optional(
      Type.String({
        description:
          'Build number/version of the operating system. e.g., the contents of android.os.Build.ID in Android, or the contents of sysctl "kern.osversion" in iOS.',
      }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('EDITOR'),
          Type.Literal('MAC_OS'),
          Type.Literal('WINDOWS'),
          Type.Literal('LINUX'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
          Type.Literal('WEB_GL'),
        ],
        { description: 'Platform where the application is running.' },
      ),
    ),
  },
  { ref: 'GoogleMapsUnityClientInfo', description: 'Client information.' },
)

export type GoogleMapsUnityClientInfo = Static<typeof GoogleMapsUnityClientInfoSchema>

export const GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema = Type.Object(
  {
    clientInfo: Type.Optional(GoogleMapsUnityClientInfoSchema),
    impressions: Type.Optional(
      Type.Array(GoogleMapsPlayablelocationsV3ImpressionSchema, {
        description:
          'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3LogImpressionsRequest',
    description: 'A request for logging impressions.',
  },
)

export type GoogleMapsPlayablelocationsV3LogImpressionsRequest = Static<
  typeof GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema
>

export const GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleMapsPlayablelocationsV3LogImpressionsResponse',
    description:
      'A response for the LogImpressions method. This method returns no data upon success.',
  },
)

export type GoogleMapsPlayablelocationsV3LogImpressionsResponse = Static<
  typeof GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema
>

export const GoogleMapsPlayablelocationsV3PlayerReportSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language code (in BCP-47 format) indicating the language of the freeform description provided in `reason_details`. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    locationName: Type.Optional(
      Type.String({ description: 'Required. The name of the playable location.' }),
    ),
    reasonDetails: Type.Optional(
      Type.String({
        description:
          'Required. A free-form description detailing why the playable location is considered bad.',
      }),
    ),
    reasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BAD_LOCATION_REASON_UNSPECIFIED'),
          Type.Literal('OTHER'),
          Type.Literal('NOT_PEDESTRIAN_ACCESSIBLE'),
          Type.Literal('NOT_OPEN_TO_PUBLIC'),
          Type.Literal('PERMANENTLY_CLOSED'),
          Type.Literal('TEMPORARILY_INACCESSIBLE'),
        ]),
        {
          description:
            'Required. One or more reasons why this playable location is considered bad.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3PlayerReport',
    description:
      'A report submitted by a player about a playable location that is considered inappropriate for use in the game.',
  },
)

export type GoogleMapsPlayablelocationsV3PlayerReport = Static<
  typeof GoogleMapsPlayablelocationsV3PlayerReportSchema
>

export const GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema = Type.Object(
  {
    clientInfo: Type.Optional(GoogleMapsUnityClientInfoSchema),
    playerReports: Type.Optional(
      Type.Array(GoogleMapsPlayablelocationsV3PlayerReportSchema, {
        description:
          'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3LogPlayerReportsRequest',
    description: "A request for logging your player's bad location reports.",
  },
)

export type GoogleMapsPlayablelocationsV3LogPlayerReportsRequest = Static<
  typeof GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema
>

export const GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleMapsPlayablelocationsV3LogPlayerReportsResponse',
    description:
      'A response for the LogPlayerReports method. This method returns no data upon success.',
  },
)

export type GoogleMapsPlayablelocationsV3LogPlayerReportsResponse = Static<
  typeof GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema
>

export const GoogleMapsPlayablelocationsV3SampleAreaFilterSchema = Type.Object(
  {
    s2CellId: Type.Optional(
      Type.String({
        description:
          'Required. The S2 cell ID of the area you want. This must be between cell level 11 and 14 (inclusive). S2 cells are 64-bit integers that identify areas on the Earth. They are hierarchical, and can therefore be used for spatial indexing. The S2 geometry library is available in a number of languages: * [C++](https://github.com/google/s2geometry) * [Java](https://github.com/google/s2-geometry-library-java) * [Go](https://github.com/golang/geo) * [Python](https://github.com/google/s2geometry/tree/master/src/python)',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SampleAreaFilter',
    description: 'Specifies the area to search for playable locations.',
  },
)

export type GoogleMapsPlayablelocationsV3SampleAreaFilter = Static<
  typeof GoogleMapsPlayablelocationsV3SampleAreaFilterSchema
>

export const GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema = Type.Object(
  {
    minSpacingMeters: Type.Optional(
      Type.Number({
        description:
          'Required. The minimum spacing between any two playable locations, measured in meters. The minimum value is 30. The maximum value is 1000. Inputs will be rounded up to the next 10 meter interval. The default value is 200m. Set this field to remove tight clusters of playable locations. Note: The spacing is a greedy algorithm. It optimizes for selecting the highest ranking locations first, not to maximize the number of locations selected. Consider the following scenario: * Rank: A: 2, B: 1, C: 3. * Distance: A--200m--B--200m--C If spacing=250, it will pick the highest ranked location [B], not [A, C]. Note: Spacing works within the game object type itself, as well as the previous ones. Suppose three game object types, each with the following spacing: * X: 400m, Y: undefined, Z: 200m. 1. Add locations for X, within 400m of each other. 2. Add locations for Y, without any spacing. 3. Finally, add locations for Z within 200m of each other as well X and Y. The distance diagram between those locations end up as: * From->To. * X->X: 400m * Y->X, Y->Y: unspecified. * Z->X, Z->Y, Z->Z: 200m.',
      }),
    ),
    pointType: Type.Optional(
      Type.Union(
        [
          Type.Literal('POINT_TYPE_UNSPECIFIED'),
          Type.Literal('CENTER_POINT'),
          Type.Literal('SNAPPED_POINT'),
        ],
        {
          description:
            'Specifies whether the minimum spacing constraint applies to the center-point or to the snapped point of playable locations. The default value is `CENTER_POINT`. If a snapped point is not available for a playable location, its center-point is used instead. Set this to the point type used in your game.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SampleSpacingOptions',
    description: 'A set of options that specifies the separation between playable locations.',
  },
)

export type GoogleMapsPlayablelocationsV3SampleSpacingOptions = Static<
  typeof GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema
>

export const GoogleMapsPlayablelocationsV3SampleFilterSchema = Type.Object(
  {
    includedTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Restricts the set of playable locations to just the [types](/maps/documentation/gaming/tt/types) that you want.',
      }),
    ),
    maxLocationCount: Type.Optional(
      Type.Integer({
        description:
          'Specifies the maximum number of playable locations to return. This value must not be greater than 1000. The default value is 100. Only the top-ranking playable locations are returned.',
      }),
    ),
    spacing: Type.Optional(GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SampleFilter',
    description: 'Specifies the filters to use when searching for playable locations.',
  },
)

export type GoogleMapsPlayablelocationsV3SampleFilter = Static<
  typeof GoogleMapsPlayablelocationsV3SampleFilterSchema
>

export const GoogleMapsPlayablelocationsV3SampleCriterionSchema = Type.Object(
  {
    fieldsToReturn: Type.Optional(
      Type.String({
        description:
          'Specifies which `PlayableLocation` fields are returned. `name` (which is used for logging impressions), `center_point` and `place_id` (or `plus_code`) are always returned. The following fields are omitted unless you specify them here: * snapped_point * types Note: The more fields you include, the more expensive in terms of data and associated latency your query will be.',
      }),
    ),
    filter: Type.Optional(GoogleMapsPlayablelocationsV3SampleFilterSchema),
    gameObjectType: Type.Optional(
      Type.Integer({
        description:
          'Required. An arbitrary, developer-defined identifier of the type of game object that the playable location is used for. This field allows you to specify criteria per game object type when searching for playable locations. You should assign a unique `game_object_type` ID across all `request_criteria` to represent a distinct type of game object. For example, 1=monster location, 2=powerup location. The response contains a map.',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SampleCriterion',
    description: 'Encapsulates a filter criterion for searching for a set of playable locations.',
  },
)

export type GoogleMapsPlayablelocationsV3SampleCriterion = Static<
  typeof GoogleMapsPlayablelocationsV3SampleCriterionSchema
>

export const GoogleTypeLatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'GoogleTypeLatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type GoogleTypeLatLng = Static<typeof GoogleTypeLatLngSchema>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema = Type.Object(
  {
    centerPoint: Type.Optional(GoogleTypeLatLngSchema),
    name: Type.Optional(
      Type.String({ description: 'Required. The name of this playable location.' }),
    ),
    placeId: Type.Optional(
      Type.String({ description: 'A [place ID] (https://developers.google.com/places/place-id)' }),
    ),
    plusCode: Type.Optional(
      Type.String({ description: 'A [plus code] (http://openlocationcode.com)' }),
    ),
    snappedPoint: Type.Optional(GoogleTypeLatLngSchema),
    types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A collection of [Playable Location Types](/maps/documentation/gaming/tt/types) for this playable location. The first type in the collection is the primary type. Type information might not be available for all playable locations.',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SamplePlayableLocation',
    description: 'A geographical point suitable for placing game objects in location-based games.',
  },
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocation = Static<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema, {
        description: 'A list of playable locations for this game object type.',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SamplePlayableLocationList',
    description: 'A list of PlayableLocation objects that satisfies a single Criterion.',
  },
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationList = Static<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema = Type.Object(
  {
    areaFilter: Type.Optional(GoogleMapsPlayablelocationsV3SampleAreaFilterSchema),
    criteria: Type.Optional(
      Type.Array(GoogleMapsPlayablelocationsV3SampleCriterionSchema, {
        description:
          'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequest',
    description:
      ' Life of a query: - When a game starts in a new location, your game server issues a SamplePlayableLocations request. The request specifies the S2 cell, and contains one or more "criteria" for filtering: - Criterion 0: i locations for long-lived bases, or level 0 monsters, or... - Criterion 1: j locations for short-lived bases, or level 1 monsters, ... - Criterion 2: k locations for random objects. - etc (up to 5 criterion may be specified). `PlayableLocationList` will then contain mutually exclusive lists of `PlayableLocation` objects that satisfy each of the criteria. Think of it as a collection of real-world locations that you can then associate with your game state. Note: These points are impermanent in nature. E.g, parks can close, and places can be removed. The response specifies how long you can expect the playable locations to last. Once they expire, you should query the `samplePlayableLocations` API again to get a fresh view of the real world.',
  },
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequest = Static<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema = Type.Object(
  {
    locationsPerGameObjectType: Type.Optional(
      Type.Record(Type.String(), GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema, {
        description:
          'Each PlayableLocation object corresponds to a game_object_type specified in the request.',
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          'Required. Specifies the "time-to-live" for the set of playable locations. You can use this value to determine how long to cache the set of playable locations. After this length of time, your back-end game server should issue a new SamplePlayableLocations request to get a fresh set of playable locations (because for example, they might have been removed, a park might have closed for the day, a business might have closed permanently).',
      }),
    ),
  },
  {
    ref: 'GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponse',
    description: ' Response for the SamplePlayableLocations method.',
  },
)

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponse = Static<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
