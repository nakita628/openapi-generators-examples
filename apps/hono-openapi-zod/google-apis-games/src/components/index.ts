import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AchievementDefinitionSchema = z
  .object({
    achievementType: z
      .enum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'])
      .meta({ description: 'The type of the achievement.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the achievement.' })
      .exactOptional(),
    experiencePoints: z
      .string()
      .meta({
        description: 'Experience points which will be earned when unlocking this achievement.',
      })
      .exactOptional(),
    formattedTotalSteps: z
      .string()
      .meta({ description: 'The total steps for an incremental achievement as a string.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the achievement.' }).exactOptional(),
    initialState: z
      .enum(['INITIAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED'])
      .meta({ description: 'The initial state of the achievement.' })
      .exactOptional(),
    isRevealedIconUrlDefault: z
      .boolean()
      .meta({
        description:
          'Indicates whether the revealed icon image being returned is a default image, or is provided by the game.',
      })
      .exactOptional(),
    isUnlockedIconUrlDefault: z
      .boolean()
      .meta({
        description:
          'Indicates whether the unlocked icon image being returned is a default image, or is game-provided.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinition`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the achievement.' }).exactOptional(),
    revealedIconUrl: z
      .string()
      .meta({ description: 'The image URL for the revealed achievement icon.' })
      .exactOptional(),
    totalSteps: z
      .int32()
      .meta({ description: 'The total steps for an incremental achievement.' })
      .exactOptional(),
    unlockedIconUrl: z
      .string()
      .meta({ description: 'The image URL for the unlocked achievement icon.' })
      .exactOptional(),
  })
  .meta({ description: 'An achievement definition object.' })
  .meta({ ref: 'AchievementDefinition' })

export type AchievementDefinition = z.infer<typeof AchievementDefinitionSchema>

export const AchievementDefinitionsListResponseSchema = z
  .object({
    items: z
      .array(AchievementDefinitionSchema)
      .meta({ description: 'The achievement definitions.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinitionsListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token corresponding to the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of achievement definition objects.' })
  .meta({ ref: 'AchievementDefinitionsListResponse' })

export type AchievementDefinitionsListResponse = z.infer<
  typeof AchievementDefinitionsListResponseSchema
>

export const AchievementIncrementResponseSchema = z
  .object({
    currentSteps: z
      .int32()
      .meta({ description: 'The current steps recorded for this incremental achievement.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementIncrementResponse`.',
      })
      .exactOptional(),
    newlyUnlocked: z
      .boolean()
      .meta({
        description:
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An achievement increment response' })
  .meta({ ref: 'AchievementIncrementResponse' })

export type AchievementIncrementResponse = z.infer<typeof AchievementIncrementResponseSchema>

export const AchievementRevealResponseSchema = z
  .object({
    currentState: z
      .enum(['REVEAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'REVEALED', 'UNLOCKED'])
      .meta({
        description:
          'The current state of the achievement for which a reveal was attempted. This might be `UNLOCKED` if the achievement was already unlocked.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementRevealResponse`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An achievement reveal response' })
  .meta({ ref: 'AchievementRevealResponse' })

export type AchievementRevealResponse = z.infer<typeof AchievementRevealResponseSchema>

export const AchievementSetStepsAtLeastResponseSchema = z
  .object({
    currentSteps: z
      .int32()
      .meta({ description: 'The current steps recorded for this incremental achievement.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementSetStepsAtLeastResponse`.',
      })
      .exactOptional(),
    newlyUnlocked: z
      .boolean()
      .meta({
        description:
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An achievement set steps at least response.' })
  .meta({ ref: 'AchievementSetStepsAtLeastResponse' })

export type AchievementSetStepsAtLeastResponse = z.infer<
  typeof AchievementSetStepsAtLeastResponseSchema
>

export const AchievementUnlockResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUnlockResponse`.',
      })
      .exactOptional(),
    newlyUnlocked: z
      .boolean()
      .meta({
        description:
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An achievement unlock response' })
  .meta({ ref: 'AchievementUnlockResponse' })

export type AchievementUnlockResponse = z.infer<typeof AchievementUnlockResponseSchema>

export const GamesAchievementIncrementSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementIncrement`.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The requestId associated with an increment to an achievement.' })
      .exactOptional(),
    steps: z
      .int32()
      .meta({ description: 'The number of steps to be incremented.' })
      .exactOptional(),
  })
  .meta({ description: 'The payload to request to increment an achievement.' })
  .meta({ ref: 'GamesAchievementIncrement' })

export type GamesAchievementIncrement = z.infer<typeof GamesAchievementIncrementSchema>

export const GamesAchievementSetStepsAtLeastSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementSetStepsAtLeast`.',
      })
      .exactOptional(),
    steps: z
      .int32()
      .meta({ description: 'The minimum number of steps for the achievement to be set to.' })
      .exactOptional(),
  })
  .meta({ description: 'The payload to request to increment an achievement.' })
  .meta({ ref: 'GamesAchievementSetStepsAtLeast' })

export type GamesAchievementSetStepsAtLeast = z.infer<typeof GamesAchievementSetStepsAtLeastSchema>

export const AchievementUpdateRequestSchema = z
  .object({
    achievementId: z
      .string()
      .meta({ description: 'The achievement this update is being applied to.' })
      .exactOptional(),
    incrementPayload: GamesAchievementIncrementSchema.meta({
      description:
        'The payload if an update of type `INCREMENT` was requested for the achievement.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateRequest`.',
      })
      .exactOptional(),
    setStepsAtLeastPayload: GamesAchievementSetStepsAtLeastSchema.meta({
      description:
        'The payload if an update of type `SET_STEPS_AT_LEAST` was requested for the achievement.',
    }).exactOptional(),
    updateType: z
      .enum([
        'ACHIEVEMENT_UPDATE_TYPE_UNSPECIFIED',
        'REVEAL',
        'UNLOCK',
        'INCREMENT',
        'SET_STEPS_AT_LEAST',
      ])
      .meta({ description: 'The type of update being applied.' })
      .exactOptional(),
  })
  .meta({ description: 'A request to update an achievement.' })
  .meta({ ref: 'AchievementUpdateRequest' })

export type AchievementUpdateRequest = z.infer<typeof AchievementUpdateRequestSchema>

export const AchievementUpdateMultipleRequestSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
      })
      .exactOptional(),
    updates: z
      .array(AchievementUpdateRequestSchema)
      .meta({ description: 'The individual achievement update requests.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of achievement update requests.' })
  .meta({ ref: 'AchievementUpdateMultipleRequest' })

export type AchievementUpdateMultipleRequest = z.infer<
  typeof AchievementUpdateMultipleRequestSchema
>

export const AchievementUpdateResponseSchema = z
  .object({
    achievementId: z
      .string()
      .meta({ description: 'The achievement this update is was applied to.' })
      .exactOptional(),
    currentState: z
      .enum(['UPDATED_ACHIEVEMENT_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED'])
      .meta({ description: 'The current state of the achievement.' })
      .exactOptional(),
    currentSteps: z
      .int32()
      .meta({
        description: 'The current steps recorded for this achievement if it is incremental.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateResponse`.',
      })
      .exactOptional(),
    newlyUnlocked: z
      .boolean()
      .meta({
        description:
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
      })
      .exactOptional(),
    updateOccurred: z
      .boolean()
      .meta({ description: 'Whether the requested updates actually affected the achievement.' })
      .exactOptional(),
  })
  .meta({ description: 'An updated achievement.' })
  .meta({ ref: 'AchievementUpdateResponse' })

export type AchievementUpdateResponse = z.infer<typeof AchievementUpdateResponseSchema>

export const AchievementUpdateMultipleResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleResponse`.',
      })
      .exactOptional(),
    updatedAchievements: z
      .array(AchievementUpdateResponseSchema)
      .meta({ description: 'The updated state of the achievements.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for UpdateMultipleAchievements rpc.' })
  .meta({ ref: 'AchievementUpdateMultipleResponse' })

export type AchievementUpdateMultipleResponse = z.infer<
  typeof AchievementUpdateMultipleResponseSchema
>

export const ImageAssetSchema = z
  .object({
    height: z.int32().meta({ description: 'The height of the asset.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#imageAsset`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the asset.' }).exactOptional(),
    url: z.string().meta({ description: 'The URL of the asset.' }).exactOptional(),
    width: z.int32().meta({ description: 'The width of the asset.' }).exactOptional(),
  })
  .meta({ description: 'An image asset object.' })
  .meta({ ref: 'ImageAsset' })

export type ImageAsset = z.infer<typeof ImageAssetSchema>

export const ApplicationCategorySchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationCategory`.',
      })
      .exactOptional(),
    primary: z.string().meta({ description: 'The primary category.' }).exactOptional(),
    secondary: z.string().meta({ description: 'The secondary category.' }).exactOptional(),
  })
  .meta({ description: 'An application category object.' })
  .meta({ ref: 'ApplicationCategory' })

export type ApplicationCategory = z.infer<typeof ApplicationCategorySchema>

export const InstanceAndroidDetailsSchema = z
  .object({
    enablePiracyCheck: z
      .boolean()
      .meta({ description: 'Flag indicating whether the anti-piracy check is enabled.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceAndroidDetails`.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'Android package name which maps to Google Play URL.' })
      .exactOptional(),
    preferred: z
      .boolean()
      .meta({ description: 'Indicates that this instance is the default for new installations.' })
      .exactOptional(),
  })
  .meta({ description: 'The Android instance details resource.' })
  .meta({ ref: 'InstanceAndroidDetails' })

export type InstanceAndroidDetails = z.infer<typeof InstanceAndroidDetailsSchema>

export const InstanceIosDetailsSchema = z
  .object({
    bundleIdentifier: z.string().meta({ description: 'Bundle identifier.' }).exactOptional(),
    itunesAppId: z.string().meta({ description: 'iTunes App ID.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceIosDetails`.',
      })
      .exactOptional(),
    preferredForIpad: z
      .boolean()
      .meta({
        description:
          'Indicates that this instance is the default for new installations on iPad devices.',
      })
      .exactOptional(),
    preferredForIphone: z
      .boolean()
      .meta({
        description:
          'Indicates that this instance is the default for new installations on iPhone devices.',
      })
      .exactOptional(),
    supportIpad: z
      .boolean()
      .meta({ description: 'Flag to indicate if this instance supports iPad.' })
      .exactOptional(),
    supportIphone: z
      .boolean()
      .meta({ description: 'Flag to indicate if this instance supports iPhone.' })
      .exactOptional(),
  })
  .meta({ description: 'The iOS details resource.' })
  .meta({ ref: 'InstanceIosDetails' })

export type InstanceIosDetails = z.infer<typeof InstanceIosDetailsSchema>

export const InstanceWebDetailsSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceWebDetails`.',
      })
      .exactOptional(),
    launchUrl: z.string().meta({ description: 'Launch URL for the game.' }).exactOptional(),
    preferred: z
      .boolean()
      .meta({ description: 'Indicates that this instance is the default for new installations.' })
      .exactOptional(),
  })
  .meta({ description: 'The Web details resource.' })
  .meta({ ref: 'InstanceWebDetails' })

export type InstanceWebDetails = z.infer<typeof InstanceWebDetailsSchema>

export const InstanceSchema = z
  .object({
    acquisitionUri: z
      .string()
      .meta({ description: 'URI which shows where a user can acquire this instance.' })
      .exactOptional(),
    androidInstance: InstanceAndroidDetailsSchema.meta({
      description: 'Platform dependent details for Android.',
    }).exactOptional(),
    iosInstance: InstanceIosDetailsSchema.meta({
      description: 'Platform dependent details for iOS.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instance`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Localized display name.' }).exactOptional(),
    platformType: z
      .enum(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP'])
      .meta({ description: 'The platform type.' })
      .exactOptional(),
    realtimePlay: z
      .boolean()
      .meta({ description: 'Flag to show if this game instance supports realtime play.' })
      .exactOptional(),
    turnBasedPlay: z
      .boolean()
      .meta({ description: 'Flag to show if this game instance supports turn based play.' })
      .exactOptional(),
    webInstance: InstanceWebDetailsSchema.meta({
      description: 'Platform dependent details for Web.',
    }).exactOptional(),
  })
  .meta({ description: 'The Instance resource.' })
  .meta({ ref: 'Instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const ApplicationSchema = z
  .object({
    achievement_count: z
      .int32()
      .meta({
        description: 'The number of achievements visible to the currently authenticated player.',
      })
      .exactOptional(),
    assets: z
      .array(ImageAssetSchema)
      .meta({ description: 'The assets of the application.' })
      .exactOptional(),
    author: z.string().meta({ description: 'The author of the application.' }).exactOptional(),
    category: ApplicationCategorySchema.meta({
      description: 'The category of the application.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the application.' })
      .exactOptional(),
    enabledFeatures: z
      .array(z.enum(['APPLICATION_FEATURE_UNSPECIFIED', 'SNAPSHOTS']))
      .meta({ description: 'A list of features that have been enabled for the application.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the application.' }).exactOptional(),
    instances: z
      .array(InstanceSchema)
      .meta({ description: 'The instances of the application.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#application`.',
      })
      .exactOptional(),
    lastUpdatedTimestamp: z
      .string()
      .meta({ description: 'The last updated timestamp of the application.' })
      .exactOptional(),
    leaderboard_count: z
      .int32()
      .meta({
        description: 'The number of leaderboards visible to the currently authenticated player.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the application.' }).exactOptional(),
    themeColor: z
      .string()
      .meta({
        description:
          'A hint to the client UI for what color to use as an app-themed color. The color is given as an RGB triplet (e.g. "E0E0E0").',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Application resource.' })
  .meta({ ref: 'Application' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationPlayerIdSchema = z
  .object({
    applicationId: z
      .string()
      .meta({ description: 'The application that this player identifier is for.' })
      .exactOptional(),
    playerId: z
      .string()
      .meta({ description: 'The player identifier for the application.' })
      .exactOptional(),
  })
  .meta({ description: 'Primary scoped player identifier for an application.' })
  .meta({ ref: 'ApplicationPlayerId' })

export type ApplicationPlayerId = z.infer<typeof ApplicationPlayerIdSchema>

export const ApplicationVerifyResponseSchema = z
  .object({
    alternate_player_id: z
      .string()
      .meta({
        description:
          'An alternate ID that was once used for the player that was issued the auth token used in this request. (This field is not normally populated.)',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationVerifyResponse`.',
      })
      .exactOptional(),
    player_id: z
      .string()
      .meta({
        description: 'The ID of the player that was issued the auth token used in this request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A third party application verification response resource.' })
  .meta({ ref: 'ApplicationVerifyResponse' })

export type ApplicationVerifyResponse = z.infer<typeof ApplicationVerifyResponseSchema>

export const CategorySchema = z
  .object({
    category: z.string().meta({ description: 'The category name.' }).exactOptional(),
    experiencePoints: z
      .string()
      .meta({ description: 'Experience points earned in this category.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#category`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data related to individual game categories.' })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const CategoryListResponseSchema = z
  .object({
    items: z
      .array(CategorySchema)
      .meta({ description: 'The list of categories with usage data.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#categoryListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token corresponding to the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A third party list metagame categories response.' })
  .meta({ ref: 'CategoryListResponse' })

export type CategoryListResponse = z.infer<typeof CategoryListResponseSchema>

export const EndPointSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'A URL suitable for loading in a web browser for the requested endpoint.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container for a URL end point of the requested type.' })
  .meta({ ref: 'EndPoint' })

export type EndPoint = z.infer<typeof EndPointSchema>

export const EventPeriodRangeSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodRange`.',
      })
      .exactOptional(),
    periodEndMillis: z
      .string()
      .meta({
        description:
          'The time when this update period ends, in millis, since 1970 UTC (Unix Epoch).',
      })
      .exactOptional(),
    periodStartMillis: z
      .string()
      .meta({
        description:
          'The time when this update period begins, in millis, since 1970 UTC (Unix Epoch).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An event period time range.' })
  .meta({ ref: 'EventPeriodRange' })

export type EventPeriodRange = z.infer<typeof EventPeriodRangeSchema>

export const EventBatchRecordFailureSchema = z
  .object({
    failureCause: z
      .enum([
        'EVENT_FAILURE_CAUSE_UNSPECIFIED',
        'TOO_LARGE',
        'TIME_PERIOD_EXPIRED',
        'TIME_PERIOD_SHORT',
        'TIME_PERIOD_LONG',
        'ALREADY_UPDATED',
        'RECORD_RATE_HIGH',
      ])
      .meta({ description: 'The cause for the update failure.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventBatchRecordFailure`.',
      })
      .exactOptional(),
    range: EventPeriodRangeSchema.meta({
      description: 'The time range which was rejected; empty for a request-wide failure.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch update failure resource.' })
  .meta({ ref: 'EventBatchRecordFailure' })

export type EventBatchRecordFailure = z.infer<typeof EventBatchRecordFailureSchema>

export const EventChildSchema = z
  .object({
    childId: z.string().meta({ description: 'The ID of the child event.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventChild`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An event child relationship resource.' })
  .meta({ ref: 'EventChild' })

export type EventChild = z.infer<typeof EventChildSchema>

export const EventDefinitionSchema = z
  .object({
    childEvents: z
      .array(EventChildSchema)
      .meta({ description: 'A list of events that are a child of this event.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of what this event represents.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The name to display for the event.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the event.' }).exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'The base URL for the image that represents the event.' })
      .exactOptional(),
    isDefaultImageUrl: z
      .boolean()
      .meta({
        description:
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinition`.',
      })
      .exactOptional(),
    visibility: z
      .enum(['EVENT_VISIBILITY_UNSPECIFIED', 'REVEALED', 'HIDDEN'])
      .meta({ description: 'The visibility of event being tracked in this definition.' })
      .exactOptional(),
  })
  .meta({ description: 'An event definition resource.' })
  .meta({ ref: 'EventDefinition' })

export type EventDefinition = z.infer<typeof EventDefinitionSchema>

export const EventDefinitionListResponseSchema = z
  .object({
    items: z
      .array(EventDefinitionSchema)
      .meta({ description: 'The event definitions.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinitionListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A ListDefinitions response.' })
  .meta({ ref: 'EventDefinitionListResponse' })

export type EventDefinitionListResponse = z.infer<typeof EventDefinitionListResponseSchema>

export const EventUpdateRequestSchema = z
  .object({
    definitionId: z
      .string()
      .meta({ description: 'The ID of the event being modified in this update.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateRequest`.',
      })
      .exactOptional(),
    updateCount: z
      .string()
      .meta({ description: 'The number of times this event occurred in this time period.' })
      .exactOptional(),
  })
  .meta({ description: 'An event period update resource.' })
  .meta({ ref: 'EventUpdateRequest' })

export type EventUpdateRequest = z.infer<typeof EventUpdateRequestSchema>

export const EventPeriodUpdateSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodUpdate`.',
      })
      .exactOptional(),
    timePeriod: EventPeriodRangeSchema.meta({
      description: 'The time period being covered by this update.',
    }).exactOptional(),
    updates: z
      .array(EventUpdateRequestSchema)
      .meta({ description: 'The updates being made for this time period.' })
      .exactOptional(),
  })
  .meta({ description: 'An event period update resource.' })
  .meta({ ref: 'EventPeriodUpdate' })

export type EventPeriodUpdate = z.infer<typeof EventPeriodUpdateSchema>

export const EventRecordFailureSchema = z
  .object({
    eventId: z
      .string()
      .meta({ description: 'The ID of the event that was not updated.' })
      .exactOptional(),
    failureCause: z
      .enum(['EVENT_UPDATE_FAILURE_CAUSE_UNSPECIFIED', 'NOT_FOUND', 'INVALID_UPDATE_VALUE'])
      .meta({ description: 'The cause for the update failure.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordFailure`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An event update failure resource.' })
  .meta({ ref: 'EventRecordFailure' })

export type EventRecordFailure = z.infer<typeof EventRecordFailureSchema>

export const EventRecordRequestSchema = z
  .object({
    currentTimeMillis: z
      .string()
      .meta({
        description:
          'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID used to identify this attempt to record events.' })
      .exactOptional(),
    timePeriods: z
      .array(EventPeriodUpdateSchema)
      .meta({ description: 'A list of the time period updates being made in this request.' })
      .exactOptional(),
  })
  .meta({ description: 'An event period update resource.' })
  .meta({ ref: 'EventRecordRequest' })

export type EventRecordRequest = z.infer<typeof EventRecordRequestSchema>

export const PlayerEventSchema = z
  .object({
    definitionId: z
      .string()
      .meta({ description: 'The ID of the event definition.' })
      .exactOptional(),
    formattedNumEvents: z
      .string()
      .meta({
        description:
          'The current number of times this event has occurred, as a string. The formatting of this string depends on the configuration of your event in the Play Games Developer Console.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEvent`.',
      })
      .exactOptional(),
    numEvents: z
      .string()
      .meta({ description: 'The current number of times this event has occurred.' })
      .exactOptional(),
    playerId: z.string().meta({ description: 'The ID of the player.' }).exactOptional(),
  })
  .meta({ description: 'An event status resource.' })
  .meta({ ref: 'PlayerEvent' })

export type PlayerEvent = z.infer<typeof PlayerEventSchema>

export const EventUpdateResponseSchema = z
  .object({
    batchFailures: z
      .array(EventBatchRecordFailureSchema)
      .meta({ description: 'Any batch-wide failures which occurred applying updates.' })
      .exactOptional(),
    eventFailures: z
      .array(EventRecordFailureSchema)
      .meta({ description: 'Any failures updating a particular event.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateResponse`.',
      })
      .exactOptional(),
    playerEvents: z
      .array(PlayerEventSchema)
      .meta({ description: 'The current status of any updated events' })
      .exactOptional(),
  })
  .meta({ description: 'An event period update resource.' })
  .meta({ ref: 'EventUpdateResponse' })

export type EventUpdateResponse = z.infer<typeof EventUpdateResponseSchema>

export const GetMultipleApplicationPlayerIdsResponseSchema = z
  .object({
    playerIds: z
      .array(ApplicationPlayerIdSchema)
      .meta({
        description:
          'Output only. The requested applications along with the scoped ids for tha player, if that player has an id for the application. If not, the application is not included in the response.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for GetMultipleApplicationPlayerIds rpc.' })
  .meta({ ref: 'GetMultipleApplicationPlayerIdsResponse' })

export type GetMultipleApplicationPlayerIdsResponse = z.infer<
  typeof GetMultipleApplicationPlayerIdsResponseSchema
>

export const LeaderboardSchema = z
  .object({
    iconUrl: z.string().meta({ description: 'The icon for the leaderboard.' }).exactOptional(),
    id: z.string().meta({ description: 'The leaderboard ID.' }).exactOptional(),
    isIconUrlDefault: z
      .boolean()
      .meta({
        description:
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboard`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the leaderboard.' }).exactOptional(),
    order: z
      .enum(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER'])
      .meta({ description: 'How scores are ordered.' })
      .exactOptional(),
  })
  .meta({ description: 'The Leaderboard resource.' })
  .meta({ ref: 'Leaderboard' })

export type Leaderboard = z.infer<typeof LeaderboardSchema>

export const PlayerLevelSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLevel`.',
      })
      .exactOptional(),
    level: z.int32().meta({ description: 'The level for the user.' }).exactOptional(),
    maxExperiencePoints: z
      .string()
      .meta({ description: 'The maximum experience points for this level.' })
      .exactOptional(),
    minExperiencePoints: z
      .string()
      .meta({ description: 'The minimum experience points for this level.' })
      .exactOptional(),
  })
  .meta({ description: "1P/3P metadata about a user's level." })
  .meta({ ref: 'PlayerLevel' })

export type PlayerLevel = z.infer<typeof PlayerLevelSchema>

export const PlayerExperienceInfoSchema = z
  .object({
    currentExperiencePoints: z
      .string()
      .meta({ description: 'The current number of experience points for the player.' })
      .exactOptional(),
    currentLevel: PlayerLevelSchema.meta({
      description: 'The current level of the player.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerExperienceInfo`.',
      })
      .exactOptional(),
    lastLevelUpTimestampMillis: z
      .string()
      .meta({
        description:
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
      })
      .exactOptional(),
    nextLevel: PlayerLevelSchema.meta({
      description:
        'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
    }).exactOptional(),
  })
  .meta({ description: "1P/3P metadata about the player's experience." })
  .meta({ ref: 'PlayerExperienceInfo' })

export type PlayerExperienceInfo = z.infer<typeof PlayerExperienceInfoSchema>

export const ProfileSettingsSchema = z
  .object({
    friendsListVisibility: z
      .enum(['FRIENDS_LIST_VISIBILITY_UNSPECIFIED', 'VISIBLE', 'REQUEST_REQUIRED', 'UNAVAILABLE'])
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#profileSettings`.',
      })
      .exactOptional(),
    profileVisible: z
      .boolean()
      .meta({
        description: "Whether the player's profile is visible to the currently signed in player.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Profile settings' })
  .meta({ ref: 'ProfileSettings' })

export type ProfileSettings = z.infer<typeof ProfileSettingsSchema>

export const PlayerSchema = z
  .object({
    avatarImageUrl: z
      .string()
      .meta({ description: 'The base URL for the image that represents the player.' })
      .exactOptional(),
    bannerUrlLandscape: z
      .string()
      .meta({ description: 'The url to the landscape mode player banner image.' })
      .exactOptional(),
    bannerUrlPortrait: z
      .string()
      .meta({ description: 'The url to the portrait mode player banner image.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The name to display for the player.' })
      .exactOptional(),
    experienceInfo: PlayerExperienceInfoSchema.meta({
      description: 'An object to represent Play Game experience information for the player.',
    }).exactOptional(),
    friendStatus: z
      .enum(['FRIEND_STATUS_UNSPECIFIED', 'NO_RELATIONSHIP', 'FRIEND'])
      .meta({
        description:
          'The friend status of the given player, relative to the requester. This is unset if the player is not sharing their friends list with the game.',
      })
      .exactOptional(),
    gamePlayerId: z
      .string()
      .meta({ description: 'Per-application unique player identifier.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#player`',
      })
      .exactOptional(),
    name: z
      .object({
        familyName: z
          .string()
          .meta({
            description:
              'The family name of this player. In some places, this is known as the last name.',
          })
          .exactOptional(),
        givenName: z
          .string()
          .meta({
            description:
              'The given name of this player. In some places, this is known as the first name.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A representation of the individual components of the name.' })
      .exactOptional(),
    originalPlayerId: z
      .string()
      .meta({
        description:
          'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
      })
      .exactOptional(),
    playerId: z.string().meta({ description: 'The ID of the player.' }).exactOptional(),
    profileSettings: ProfileSettingsSchema.meta({
      description:
        "The player's profile settings. Controls whether or not the player's profile is visible to other players.",
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: "The player's title rewarded for their game activities." })
      .exactOptional(),
  })
  .meta({ description: 'A Player resource.' })
  .meta({ ref: 'Player' })

export type Player = z.infer<typeof PlayerSchema>

export const LeaderboardEntrySchema = z
  .object({
    formattedScore: z
      .string()
      .meta({ description: 'The localized string for the numerical value of this score.' })
      .exactOptional(),
    formattedScoreRank: z
      .string()
      .meta({
        description: 'The localized string for the rank of this score for this leaderboard.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardEntry`.',
      })
      .exactOptional(),
    player: PlayerSchema.meta({ description: 'The player who holds this score.' }).exactOptional(),
    scoreRank: z
      .string()
      .meta({ description: 'The rank of this score for this leaderboard.' })
      .exactOptional(),
    scoreTag: z
      .string()
      .meta({
        description:
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      })
      .exactOptional(),
    scoreValue: z
      .string()
      .meta({ description: 'The numerical value of this score.' })
      .exactOptional(),
    timeSpan: z
      .enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'])
      .meta({ description: 'The time span of this high score.' })
      .exactOptional(),
    writeTimestampMillis: z
      .string()
      .meta({
        description:
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Leaderboard Entry resource.' })
  .meta({ ref: 'LeaderboardEntry' })

export type LeaderboardEntry = z.infer<typeof LeaderboardEntrySchema>

export const LeaderboardListResponseSchema = z
  .object({
    items: z.array(LeaderboardSchema).meta({ description: 'The leaderboards.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token corresponding to the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of leaderboard objects.' })
  .meta({ ref: 'LeaderboardListResponse' })

export type LeaderboardListResponse = z.infer<typeof LeaderboardListResponseSchema>

export const LeaderboardScoreRankSchema = z
  .object({
    formattedNumScores: z
      .string()
      .meta({ description: 'The number of scores in the leaderboard as a string.' })
      .exactOptional(),
    formattedRank: z
      .string()
      .meta({ description: 'The rank in the leaderboard as a string.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScoreRank`.',
      })
      .exactOptional(),
    numScores: z
      .string()
      .meta({ description: 'The number of scores in the leaderboard.' })
      .exactOptional(),
    rank: z.string().meta({ description: 'The rank in the leaderboard.' }).exactOptional(),
  })
  .meta({ description: 'A score rank in a leaderboard.' })
  .meta({ ref: 'LeaderboardScoreRank' })

export type LeaderboardScoreRank = z.infer<typeof LeaderboardScoreRankSchema>

export const LeaderboardScoresSchema = z
  .object({
    items: z
      .array(LeaderboardEntrySchema)
      .meta({ description: 'The scores in the leaderboard.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScores`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
    numScores: z
      .string()
      .meta({ description: 'The total number of scores in the leaderboard.' })
      .exactOptional(),
    playerScore: LeaderboardEntrySchema.meta({
      description:
        "The score of the requesting player on the leaderboard. The player's score may appear both here and in the list of scores above. If you are viewing a public leaderboard and the player is not sharing their gameplay information publicly, the `scoreRank`and `formattedScoreRank` values will not be present.",
    }).exactOptional(),
    prevPageToken: z
      .string()
      .meta({ description: 'The pagination token for the previous page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A ListScores response.' })
  .meta({ ref: 'LeaderboardScores' })

export type LeaderboardScores = z.infer<typeof LeaderboardScoresSchema>

export const MetagameConfigSchema = z
  .object({
    currentVersion: z
      .int32()
      .meta({
        description:
          'Current version of the metagame configuration data. When this data is updated, the version number will be increased by one.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#metagameConfig`.',
      })
      .exactOptional(),
    playerLevels: z
      .array(PlayerLevelSchema)
      .meta({ description: 'The list of player levels.' })
      .exactOptional(),
  })
  .meta({ description: 'The metagame config resource' })
  .meta({ ref: 'MetagameConfig' })

export type MetagameConfig = z.infer<typeof MetagameConfigSchema>

export const PlayerAchievementSchema = z
  .object({
    achievementState: z
      .enum(['STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED'])
      .meta({ description: 'The state of the achievement.' })
      .exactOptional(),
    currentSteps: z
      .int32()
      .meta({ description: 'The current steps for an incremental achievement.' })
      .exactOptional(),
    experiencePoints: z
      .string()
      .meta({
        description:
          'Experience points earned for the achievement. This field is absent for achievements that have not yet been unlocked and 0 for achievements that have been unlocked by testers but that are unpublished.',
      })
      .exactOptional(),
    formattedCurrentStepsString: z
      .string()
      .meta({ description: 'The current steps for an incremental achievement as a string.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the achievement.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievement`.',
      })
      .exactOptional(),
    lastUpdatedTimestamp: z
      .string()
      .meta({ description: "The timestamp of the last modification to this achievement's state." })
      .exactOptional(),
  })
  .meta({ description: 'An achievement object.' })
  .meta({ ref: 'PlayerAchievement' })

export type PlayerAchievement = z.infer<typeof PlayerAchievementSchema>

export const PlayerAchievementListResponseSchema = z
  .object({
    items: z
      .array(PlayerAchievementSchema)
      .meta({ description: 'The achievements.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievementListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token corresponding to the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of achievement objects.' })
  .meta({ ref: 'PlayerAchievementListResponse' })

export type PlayerAchievementListResponse = z.infer<typeof PlayerAchievementListResponseSchema>

export const PlayerEventListResponseSchema = z
  .object({
    items: z.array(PlayerEventSchema).meta({ description: 'The player events.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEventListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A ListByPlayer response.' })
  .meta({ ref: 'PlayerEventListResponse' })

export type PlayerEventListResponse = z.infer<typeof PlayerEventListResponseSchema>

export const PlayerLeaderboardScoreSchema = z
  .object({
    friendsRank: LeaderboardScoreRankSchema.meta({
      description: 'The rank of the score in the friends collection for this leaderboard.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScore`.',
      })
      .exactOptional(),
    leaderboard_id: z
      .string()
      .meta({ description: 'The ID of the leaderboard this score is in.' })
      .exactOptional(),
    publicRank: LeaderboardScoreRankSchema.meta({
      description:
        'The public rank of the score in this leaderboard. This object will not be present if the user is not sharing their scores publicly.',
    }).exactOptional(),
    scoreString: z
      .string()
      .meta({ description: 'The formatted value of this score.' })
      .exactOptional(),
    scoreTag: z
      .string()
      .meta({
        description:
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      })
      .exactOptional(),
    scoreValue: z
      .string()
      .meta({ description: 'The numerical value of this score.' })
      .exactOptional(),
    socialRank: LeaderboardScoreRankSchema.meta({
      description: 'The social rank of the score in this leaderboard.',
    }).exactOptional(),
    timeSpan: z
      .enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'])
      .meta({ description: 'The time span of this score.' })
      .exactOptional(),
    writeTimestamp: z
      .string()
      .meta({
        description:
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A player leaderboard score object.' })
  .meta({ ref: 'PlayerLeaderboardScore' })

export type PlayerLeaderboardScore = z.infer<typeof PlayerLeaderboardScoreSchema>

export const PlayerLeaderboardScoreListResponseSchema = z
  .object({
    items: z
      .array(PlayerLeaderboardScoreSchema)
      .meta({ description: 'The leaderboard scores.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScoreListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
    player: PlayerSchema.meta({
      description: 'The Player resources for the owner of this score.',
    }).exactOptional(),
  })
  .meta({ description: 'A list of player leaderboard scores.' })
  .meta({ ref: 'PlayerLeaderboardScoreListResponse' })

export type PlayerLeaderboardScoreListResponse = z.infer<
  typeof PlayerLeaderboardScoreListResponseSchema
>

export const PlayerListResponseSchema = z
  .object({
    items: z.array(PlayerSchema).meta({ description: 'The players.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token corresponding to the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A third party player list response.' })
  .meta({ ref: 'PlayerListResponse' })

export type PlayerListResponse = z.infer<typeof PlayerListResponseSchema>

export const PlayerScoreSchema = z
  .object({
    formattedScore: z
      .string()
      .meta({ description: 'The formatted score for this player score.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScore`.',
      })
      .exactOptional(),
    score: z
      .string()
      .meta({ description: 'The numerical value for this player score.' })
      .exactOptional(),
    scoreTag: z
      .string()
      .meta({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      })
      .exactOptional(),
    timeSpan: z
      .enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'])
      .meta({ description: 'The time span for this player score.' })
      .exactOptional(),
  })
  .meta({ description: 'A player score.' })
  .meta({ ref: 'PlayerScore' })

export type PlayerScore = z.infer<typeof PlayerScoreSchema>

export const PlayerScoreResponseSchema = z
  .object({
    beatenScoreTimeSpans: z
      .array(z.enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']))
      .meta({
        description:
          'The time spans where the submitted score is better than the existing score for that time span.',
      })
      .exactOptional(),
    formattedScore: z
      .string()
      .meta({ description: 'The formatted value of the submitted score.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreResponse`.',
      })
      .exactOptional(),
    leaderboardId: z
      .string()
      .meta({ description: 'The leaderboard ID that this score was submitted to.' })
      .exactOptional(),
    scoreTag: z
      .string()
      .meta({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      })
      .exactOptional(),
    unbeatenScores: z
      .array(PlayerScoreSchema)
      .meta({
        description:
          "The scores in time spans that have not been beaten. As an example, the submitted score may be better than the player's `DAILY` score, but not better than the player's scores for the `WEEKLY` or `ALL_TIME` time spans.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of leaderboard entry resources.' })
  .meta({ ref: 'PlayerScoreResponse' })

export type PlayerScoreResponse = z.infer<typeof PlayerScoreResponseSchema>

export const PlayerScoreListResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreListResponse`.',
      })
      .exactOptional(),
    submittedScores: z
      .array(PlayerScoreResponseSchema)
      .meta({ description: 'The score submissions statuses.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of score submission statuses.' })
  .meta({ ref: 'PlayerScoreListResponse' })

export type PlayerScoreListResponse = z.infer<typeof PlayerScoreListResponseSchema>

export const ScoreSubmissionSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#scoreSubmission`.',
      })
      .exactOptional(),
    leaderboardId: z
      .string()
      .meta({ description: 'The leaderboard this score is being submitted to.' })
      .exactOptional(),
    score: z.string().meta({ description: 'The new score being submitted.' }).exactOptional(),
    scoreTag: z
      .string()
      .meta({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'Signature Values will contain URI-safe characters as defined by section 2.3 of RFC 3986.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to submit a score to leaderboards.' })
  .meta({ ref: 'ScoreSubmission' })

export type ScoreSubmission = z.infer<typeof ScoreSubmissionSchema>

export const PlayerScoreSubmissionListSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
      })
      .exactOptional(),
    scores: z
      .array(ScoreSubmissionSchema)
      .meta({ description: 'The score submissions.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of score submission requests.' })
  .meta({ ref: 'PlayerScoreSubmissionList' })

export type PlayerScoreSubmissionList = z.infer<typeof PlayerScoreSubmissionListSchema>

export const RevisionCheckResponseSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'The version of the API this client revision should use when calling API methods.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#revisionCheckResponse`.',
      })
      .exactOptional(),
    revisionStatus: z
      .enum(['REVISION_STATUS_UNSPECIFIED', 'OK', 'DEPRECATED', 'INVALID'])
      .meta({ description: 'The result of the revision check.' })
      .exactOptional(),
  })
  .meta({ description: 'A third party checking a revision response.' })
  .meta({ ref: 'RevisionCheckResponse' })

export type RevisionCheckResponse = z.infer<typeof RevisionCheckResponseSchema>

export const ScopedPlayerIdsSchema = z
  .object({
    developerPlayerKey: z
      .string()
      .meta({
        description:
          'Identifier of the player across all games of the given developer. Every player has the same developer_player_key in all games of one developer. Developer player key changes for the game if the game is transferred to another developer. Note that game_player_id will stay unchanged.',
      })
      .exactOptional(),
    gamePlayerId: z
      .string()
      .meta({
        description:
          'Game-scoped player identifier. This is the same id that is returned in GetPlayer game_player_id field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Scoped player identifiers.' })
  .meta({ ref: 'ScopedPlayerIds' })

export type ScopedPlayerIds = z.infer<typeof ScopedPlayerIdsSchema>

export const SnapshotImageSchema = z
  .object({
    height: z.int32().meta({ description: 'The height of the image.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotImage`.',
      })
      .exactOptional(),
    mime_type: z.string().meta({ description: 'The MIME type of the image.' }).exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL of the image. This URL may be invalidated at any time and should not be cached.',
      })
      .exactOptional(),
    width: z.int32().meta({ description: 'The width of the image.' }).exactOptional(),
  })
  .meta({ description: 'An image of a snapshot.' })
  .meta({ ref: 'SnapshotImage' })

export type SnapshotImage = z.infer<typeof SnapshotImageSchema>

export const SnapshotSchema = z
  .object({
    coverImage: SnapshotImageSchema.meta({
      description: 'The cover image of this snapshot. May be absent if there is no image.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of this snapshot.' })
      .exactOptional(),
    driveId: z
      .string()
      .meta({
        description:
          'The ID of the file underlying this snapshot in the Drive API. Only present if the snapshot is a view on a Drive file and the file is owned by the caller.',
      })
      .exactOptional(),
    durationMillis: z
      .string()
      .meta({ description: 'The duration associated with this snapshot, in millis.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the snapshot.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshot`.',
      })
      .exactOptional(),
    lastModifiedMillis: z
      .string()
      .meta({
        description:
          'The timestamp (in millis since Unix epoch) of the last modification to this snapshot.',
      })
      .exactOptional(),
    progressValue: z
      .string()
      .meta({
        description:
          'The progress value (64-bit integer set by developer) associated with this snapshot.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of this snapshot.' }).exactOptional(),
    type: z
      .enum(['SNAPSHOT_TYPE_UNSPECIFIED', 'SAVE_GAME'])
      .meta({ description: 'The type of this snapshot.' })
      .exactOptional(),
    uniqueName: z
      .string()
      .meta({ description: 'The unique name provided when the snapshot was created.' })
      .exactOptional(),
  })
  .meta({ description: 'An snapshot object.' })
  .meta({ ref: 'Snapshot' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const SnapshotListResponseSchema = z
  .object({
    items: z.array(SnapshotSchema).meta({ description: 'The snapshots.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token corresponding to the next page of results. If there are no more results, the token is omitted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A third party list snapshots response.' })
  .meta({ ref: 'SnapshotListResponse' })

export type SnapshotListResponse = z.infer<typeof SnapshotListResponseSchema>

export const StatsResponseSchema = z
  .object({
    avg_session_length_minutes: z
      .float32()
      .meta({
        description:
          'Average session length in minutes of the player. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
      })
      .exactOptional(),
    churn_probability: z
      .float32()
      .meta({
        description:
          'The probability of the player not returning to play the game in the next day. E.g., 0, 0.1, 0.5, ..., 1.0. Not populated if there is not enough information.',
      })
      .exactOptional(),
    days_since_last_played: z
      .int32()
      .meta({
        description:
          'Number of days since the player last played this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      })
      .exactOptional(),
    high_spender_probability: z
      .float32()
      .meta({
        description:
          'The probability of the player going to spend beyond a threshold amount of money. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#statsResponse`.',
      })
      .exactOptional(),
    num_purchases: z
      .int32()
      .meta({
        description:
          'Number of in-app purchases made by the player in this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      })
      .exactOptional(),
    num_sessions: z
      .int32()
      .meta({
        description:
          'The approximate number of sessions of the player within the last 28 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      })
      .exactOptional(),
    num_sessions_percentile: z
      .float32()
      .meta({
        description:
          'The approximation of the sessions percentile of the player within the last 30 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
      })
      .exactOptional(),
    spend_percentile: z
      .float32()
      .meta({
        description:
          'The approximate spend percentile of the player in this game. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
      })
      .exactOptional(),
    spend_probability: z
      .float32()
      .meta({
        description:
          'The probability of the player going to spend the game in the next seven days. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
      })
      .exactOptional(),
    total_spend_next_28_days: z
      .float32()
      .meta({
        description:
          'The predicted amount of money that the player going to spend in the next 28 days. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A third party stats resource.' })
  .meta({ ref: 'StatsResponse' })

export type StatsResponse = z.infer<typeof StatsResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive.appdata':
          'See, create, and delete its own configuration data in your Google Drive',
        'https://www.googleapis.com/auth/games':
          'Create, edit, and delete your Google Play Games activity',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive.appdata':
          'See, create, and delete its own configuration data in your Google Drive',
        'https://www.googleapis.com/auth/games':
          'Create, edit, and delete your Google Play Games activity',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
