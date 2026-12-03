import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleMapsPlayablelocationsV3ImpressionSchema = z
  .object({
    gameObjectType: z
      .int32()
      .meta({
        description:
          'An arbitrary, developer-defined type identifier for each type of game object used in your game. Since players interact with differ types of game objects in different ways, this field allows you to segregate impression data by type for analysis. You should assign a unique `game_object_type` ID to represent a distinct type of game object in your game. For example, 1=monster location, 2=powerup location.',
      })
      .exactOptional(),
    impressionType: z
      .enum(['IMPRESSION_TYPE_UNSPECIFIED', 'PRESENTED', 'INTERACTED'])
      .meta({ description: 'Required. The type of impression event.' })
      .exactOptional(),
    locationName: z
      .string()
      .meta({ description: 'Required. The name of the playable location.' })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates impression event details.' })

export type GoogleMapsPlayablelocationsV3Impression = z.infer<
  typeof GoogleMapsPlayablelocationsV3ImpressionSchema
>

export const GoogleMapsUnityClientInfoSchema = z
  .object({
    apiClient: z
      .string()
      .meta({
        description:
          'API client name and version. For example, the SDK calling the API. The exact format is up to the client.',
      })
      .exactOptional(),
    applicationId: z
      .string()
      .meta({
        description:
          'Application ID, such as the package name on Android and the bundle identifier on iOS platforms.',
      })
      .exactOptional(),
    applicationVersion: z
      .string()
      .meta({
        description:
          'Application version number, such as "1.2.3". The exact format is application-dependent.',
      })
      .exactOptional(),
    deviceModel: z
      .string()
      .meta({
        description:
          'Device model as reported by the device. The exact format is platform-dependent.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Language code (in BCP-47 format) indicating the UI language of the client. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    operatingSystem: z
      .string()
      .meta({
        description:
          'Operating system name and version as reported by the OS. For example, "Mac OS X 10.10.4". The exact format is platform-dependent.',
      })
      .exactOptional(),
    operatingSystemBuild: z
      .string()
      .meta({
        description:
          'Build number/version of the operating system. e.g., the contents of android.os.Build.ID in Android, or the contents of sysctl "kern.osversion" in iOS.',
      })
      .exactOptional(),
    platform: z
      .enum([
        'PLATFORM_UNSPECIFIED',
        'EDITOR',
        'MAC_OS',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'IOS',
        'WEB_GL',
      ])
      .meta({ description: 'Platform where the application is running.' })
      .exactOptional(),
  })
  .meta({ description: 'Client information.' })

export type GoogleMapsUnityClientInfo = z.infer<typeof GoogleMapsUnityClientInfoSchema>

export const GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema = z
  .object({
    clientInfo: GoogleMapsUnityClientInfoSchema.meta({
      description:
        'Required. Information about the client device. For example, device model and operating system.',
    }).exactOptional(),
    impressions: z
      .array(GoogleMapsPlayablelocationsV3ImpressionSchema)
      .meta({
        description:
          'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for logging impressions.' })

export type GoogleMapsPlayablelocationsV3LogImpressionsRequest = z.infer<
  typeof GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema
>

export const GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema = z
  .object({})
  .meta({
    description:
      'A response for the LogImpressions method. This method returns no data upon success.',
  })

export type GoogleMapsPlayablelocationsV3LogImpressionsResponse = z.infer<
  typeof GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema
>

export const GoogleMapsPlayablelocationsV3PlayerReportSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'Language code (in BCP-47 format) indicating the language of the freeform description provided in `reason_details`. Examples are "en", "en-US" or "ja-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    locationName: z
      .string()
      .meta({ description: 'Required. The name of the playable location.' })
      .exactOptional(),
    reasonDetails: z
      .string()
      .meta({
        description:
          'Required. A free-form description detailing why the playable location is considered bad.',
      })
      .exactOptional(),
    reasons: z
      .array(
        z.enum([
          'BAD_LOCATION_REASON_UNSPECIFIED',
          'OTHER',
          'NOT_PEDESTRIAN_ACCESSIBLE',
          'NOT_OPEN_TO_PUBLIC',
          'PERMANENTLY_CLOSED',
          'TEMPORARILY_INACCESSIBLE',
        ]),
      )
      .meta({
        description: 'Required. One or more reasons why this playable location is considered bad.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A report submitted by a player about a playable location that is considered inappropriate for use in the game.',
  })

export type GoogleMapsPlayablelocationsV3PlayerReport = z.infer<
  typeof GoogleMapsPlayablelocationsV3PlayerReportSchema
>

export const GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema = z
  .object({
    clientInfo: GoogleMapsUnityClientInfoSchema.meta({
      description:
        'Required. Information about the client device (for example, device model and operating system).',
    }).exactOptional(),
    playerReports: z
      .array(GoogleMapsPlayablelocationsV3PlayerReportSchema)
      .meta({
        description:
          'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
      })
      .exactOptional(),
  })
  .meta({ description: "A request for logging your player's bad location reports." })

export type GoogleMapsPlayablelocationsV3LogPlayerReportsRequest = z.infer<
  typeof GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema
>

export const GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema = z
  .object({})
  .meta({
    description:
      'A response for the LogPlayerReports method. This method returns no data upon success.',
  })

export type GoogleMapsPlayablelocationsV3LogPlayerReportsResponse = z.infer<
  typeof GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema
>

export const GoogleMapsPlayablelocationsV3SampleAreaFilterSchema = z
  .object({
    s2CellId: z
      .string()
      .meta({
        description:
          'Required. The S2 cell ID of the area you want. This must be between cell level 11 and 14 (inclusive). S2 cells are 64-bit integers that identify areas on the Earth. They are hierarchical, and can therefore be used for spatial indexing. The S2 geometry library is available in a number of languages: * [C++](https://github.com/google/s2geometry) * [Java](https://github.com/google/s2-geometry-library-java) * [Go](https://github.com/golang/geo) * [Python](https://github.com/google/s2geometry/tree/master/src/python)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the area to search for playable locations.' })

export type GoogleMapsPlayablelocationsV3SampleAreaFilter = z.infer<
  typeof GoogleMapsPlayablelocationsV3SampleAreaFilterSchema
>

export const GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema = z
  .object({
    minSpacingMeters: z
      .number()
      .meta({
        description:
          'Required. The minimum spacing between any two playable locations, measured in meters. The minimum value is 30. The maximum value is 1000. Inputs will be rounded up to the next 10 meter interval. The default value is 200m. Set this field to remove tight clusters of playable locations. Note: The spacing is a greedy algorithm. It optimizes for selecting the highest ranking locations first, not to maximize the number of locations selected. Consider the following scenario: * Rank: A: 2, B: 1, C: 3. * Distance: A--200m--B--200m--C If spacing=250, it will pick the highest ranked location [B], not [A, C]. Note: Spacing works within the game object type itself, as well as the previous ones. Suppose three game object types, each with the following spacing: * X: 400m, Y: undefined, Z: 200m. 1. Add locations for X, within 400m of each other. 2. Add locations for Y, without any spacing. 3. Finally, add locations for Z within 200m of each other as well X and Y. The distance diagram between those locations end up as: * From->To. * X->X: 400m * Y->X, Y->Y: unspecified. * Z->X, Z->Y, Z->Z: 200m.',
      })
      .exactOptional(),
    pointType: z
      .enum(['POINT_TYPE_UNSPECIFIED', 'CENTER_POINT', 'SNAPPED_POINT'])
      .meta({
        description:
          'Specifies whether the minimum spacing constraint applies to the center-point or to the snapped point of playable locations. The default value is `CENTER_POINT`. If a snapped point is not available for a playable location, its center-point is used instead. Set this to the point type used in your game.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A set of options that specifies the separation between playable locations.',
  })

export type GoogleMapsPlayablelocationsV3SampleSpacingOptions = z.infer<
  typeof GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema
>

export const GoogleMapsPlayablelocationsV3SampleFilterSchema = z
  .object({
    includedTypes: z
      .array(z.string())
      .meta({
        description:
          'Restricts the set of playable locations to just the [types](/maps/documentation/gaming/tt/types) that you want.',
      })
      .exactOptional(),
    maxLocationCount: z
      .int32()
      .meta({
        description:
          'Specifies the maximum number of playable locations to return. This value must not be greater than 1000. The default value is 100. Only the top-ranking playable locations are returned.',
      })
      .exactOptional(),
    spacing: GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema.meta({
      description:
        'A set of options that control the spacing between playable locations. By default the minimum distance between locations is 200m.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies the filters to use when searching for playable locations.' })

export type GoogleMapsPlayablelocationsV3SampleFilter = z.infer<
  typeof GoogleMapsPlayablelocationsV3SampleFilterSchema
>

export const GoogleMapsPlayablelocationsV3SampleCriterionSchema = z
  .object({
    fieldsToReturn: z
      .string()
      .meta({
        description:
          'Specifies which `PlayableLocation` fields are returned. `name` (which is used for logging impressions), `center_point` and `place_id` (or `plus_code`) are always returned. The following fields are omitted unless you specify them here: * snapped_point * types Note: The more fields you include, the more expensive in terms of data and associated latency your query will be.',
      })
      .exactOptional(),
    filter: GoogleMapsPlayablelocationsV3SampleFilterSchema.meta({
      description:
        'Specifies filtering options, and specifies what will be included in the result set.',
    }).exactOptional(),
    gameObjectType: z
      .int32()
      .meta({
        description:
          'Required. An arbitrary, developer-defined identifier of the type of game object that the playable location is used for. This field allows you to specify criteria per game object type when searching for playable locations. You should assign a unique `game_object_type` ID across all `request_criteria` to represent a distinct type of game object. For example, 1=monster location, 2=powerup location. The response contains a map.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Encapsulates a filter criterion for searching for a set of playable locations.',
  })

export type GoogleMapsPlayablelocationsV3SampleCriterion = z.infer<
  typeof GoogleMapsPlayablelocationsV3SampleCriterionSchema
>

export const GoogleTypeLatLngSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  })

export type GoogleTypeLatLng = z.infer<typeof GoogleTypeLatLngSchema>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema = z
  .object({
    centerPoint: GoogleTypeLatLngSchema.meta({
      description:
        'Required. The latitude and longitude associated with the center of the playable location. By default, the set of playable locations returned from SamplePlayableLocations use center-point coordinates.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The name of this playable location.' })
      .exactOptional(),
    placeId: z
      .string()
      .meta({ description: 'A [place ID] (https://developers.google.com/places/place-id)' })
      .exactOptional(),
    plusCode: z
      .string()
      .meta({ description: 'A [plus code] (http://openlocationcode.com)' })
      .exactOptional(),
    snappedPoint: GoogleTypeLatLngSchema.meta({
      description:
        "The playable location's coordinates, snapped to the sidewalk of the nearest road, if a nearby road exists.",
    }).exactOptional(),
    types: z
      .array(z.string())
      .meta({
        description:
          'A collection of [Playable Location Types](/maps/documentation/gaming/tt/types) for this playable location. The first type in the collection is the primary type. Type information might not be available for all playable locations.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A geographical point suitable for placing game objects in location-based games.',
  })

export type GoogleMapsPlayablelocationsV3SamplePlayableLocation = z.infer<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema = z
  .object({
    locations: z
      .array(GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema)
      .meta({ description: 'A list of playable locations for this game object type.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of PlayableLocation objects that satisfies a single Criterion.' })

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationList = z.infer<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema = z
  .object({
    areaFilter: GoogleMapsPlayablelocationsV3SampleAreaFilterSchema.meta({
      description: 'Required. Specifies the area to search within for playable locations.',
    }).exactOptional(),
    criteria: z
      .array(GoogleMapsPlayablelocationsV3SampleCriterionSchema)
      .meta({
        description:
          'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      ' Life of a query: - When a game starts in a new location, your game server issues a SamplePlayableLocations request. The request specifies the S2 cell, and contains one or more "criteria" for filtering: - Criterion 0: i locations for long-lived bases, or level 0 monsters, or... - Criterion 1: j locations for short-lived bases, or level 1 monsters, ... - Criterion 2: k locations for random objects. - etc (up to 5 criterion may be specified). `PlayableLocationList` will then contain mutually exclusive lists of `PlayableLocation` objects that satisfy each of the criteria. Think of it as a collection of real-world locations that you can then associate with your game state. Note: These points are impermanent in nature. E.g, parks can close, and places can be removed. The response specifies how long you can expect the playable locations to last. Once they expire, you should query the `samplePlayableLocations` API again to get a fresh view of the real world.',
  })

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequest = z.infer<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema
>

export const GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema = z
  .object({
    locationsPerGameObjectType: z
      .record(z.string(), GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema)
      .meta({
        description:
          'Each PlayableLocation object corresponds to a game_object_type specified in the request.',
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'Required. Specifies the "time-to-live" for the set of playable locations. You can use this value to determine how long to cache the set of playable locations. After this length of time, your back-end game server should issue a new SamplePlayableLocations request to get a fresh set of playable locations (because for example, they might have been removed, a park might have closed for the day, a business might have closed permanently).',
      })
      .exactOptional(),
  })
  .meta({ description: ' Response for the SamplePlayableLocations method.' })

export type GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponse = z.infer<
  typeof GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const postV3LogImpressionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema,
  response: GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
})

export const postV3LogPlayerReportsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema,
  response: GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
})

export const postV3SamplePlayableLocationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema,
  response: GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
})
