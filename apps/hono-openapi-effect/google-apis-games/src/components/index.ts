import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AchievementDefinitionSchema = Schema.Struct({
  achievementType: Schema.optionalKey(
    Schema.Literals(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']).annotate({
      description: 'The type of the achievement.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the achievement.' }),
  ),
  experiencePoints: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Experience points which will be earned when unlocking this achievement.',
    }),
  ),
  formattedTotalSteps: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total steps for an incremental achievement as a string.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the achievement.' })),
  initialState: Schema.optionalKey(
    Schema.Literals([
      'INITIAL_ACHIEVEMENT_STATE_UNSPECIFIED',
      'HIDDEN',
      'REVEALED',
      'UNLOCKED',
    ]).annotate({ description: 'The initial state of the achievement.' }),
  ),
  isRevealedIconUrlDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the revealed icon image being returned is a default image, or is provided by the game.',
    }),
  ),
  isUnlockedIconUrlDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the unlocked icon image being returned is a default image, or is game-provided.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinition`.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the achievement.' })),
  revealedIconUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The image URL for the revealed achievement icon.' }),
  ),
  totalSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total steps for an incremental achievement.',
    }),
  ),
  unlockedIconUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The image URL for the unlocked achievement icon.' }),
  ),
})
  .annotate({ description: 'An achievement definition object.' })
  .annotate({ identifier: 'AchievementDefinition' })

export type AchievementDefinition = Schema.Schema.Type<typeof AchievementDefinitionSchema>

export const AchievementDefinitionsListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AchievementDefinitionSchema).annotate({
      description: 'The achievement definitions.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinitionsListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token corresponding to the next page of results.' }),
  ),
})
  .annotate({ description: 'A list of achievement definition objects.' })
  .annotate({ identifier: 'AchievementDefinitionsListResponse' })

export type AchievementDefinitionsListResponse = Schema.Schema.Type<
  typeof AchievementDefinitionsListResponseSchema
>

export const AchievementIncrementResponseSchema = Schema.Struct({
  currentSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The current steps recorded for this incremental achievement.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementIncrementResponse`.',
    }),
  ),
  newlyUnlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the current steps for the achievement has reached the number of steps required to unlock.',
    }),
  ),
})
  .annotate({ description: 'An achievement increment response' })
  .annotate({ identifier: 'AchievementIncrementResponse' })

export type AchievementIncrementResponse = Schema.Schema.Type<
  typeof AchievementIncrementResponseSchema
>

export const AchievementRevealResponseSchema = Schema.Struct({
  currentState: Schema.optionalKey(
    Schema.Literals(['REVEAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'REVEALED', 'UNLOCKED']).annotate({
      description:
        'The current state of the achievement for which a reveal was attempted. This might be `UNLOCKED` if the achievement was already unlocked.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementRevealResponse`.',
    }),
  ),
})
  .annotate({ description: 'An achievement reveal response' })
  .annotate({ identifier: 'AchievementRevealResponse' })

export type AchievementRevealResponse = Schema.Schema.Type<typeof AchievementRevealResponseSchema>

export const AchievementSetStepsAtLeastResponseSchema = Schema.Struct({
  currentSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The current steps recorded for this incremental achievement.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementSetStepsAtLeastResponse`.',
    }),
  ),
  newlyUnlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the current steps for the achievement has reached the number of steps required to unlock.',
    }),
  ),
})
  .annotate({ description: 'An achievement set steps at least response.' })
  .annotate({ identifier: 'AchievementSetStepsAtLeastResponse' })

export type AchievementSetStepsAtLeastResponse = Schema.Schema.Type<
  typeof AchievementSetStepsAtLeastResponseSchema
>

export const AchievementUnlockResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUnlockResponse`.',
    }),
  ),
  newlyUnlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
    }),
  ),
})
  .annotate({ description: 'An achievement unlock response' })
  .annotate({ identifier: 'AchievementUnlockResponse' })

export type AchievementUnlockResponse = Schema.Schema.Type<typeof AchievementUnlockResponseSchema>

export const GamesAchievementIncrementSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementIncrement`.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The requestId associated with an increment to an achievement.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of steps to be incremented.',
    }),
  ),
})
  .annotate({ description: 'The payload to request to increment an achievement.' })
  .annotate({ identifier: 'GamesAchievementIncrement' })

export type GamesAchievementIncrement = Schema.Schema.Type<typeof GamesAchievementIncrementSchema>

export const GamesAchievementSetStepsAtLeastSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementSetStepsAtLeast`.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum number of steps for the achievement to be set to.',
    }),
  ),
})
  .annotate({ description: 'The payload to request to increment an achievement.' })
  .annotate({ identifier: 'GamesAchievementSetStepsAtLeast' })

export type GamesAchievementSetStepsAtLeast = Schema.Schema.Type<
  typeof GamesAchievementSetStepsAtLeastSchema
>

export const AchievementUpdateRequestSchema = Schema.Struct({
  achievementId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The achievement this update is being applied to.' }),
  ),
  incrementPayload: Schema.optionalKey(
    GamesAchievementIncrementSchema.annotate({
      description:
        'The payload if an update of type `INCREMENT` was requested for the achievement.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateRequest`.',
    }),
  ),
  setStepsAtLeastPayload: Schema.optionalKey(
    GamesAchievementSetStepsAtLeastSchema.annotate({
      description:
        'The payload if an update of type `SET_STEPS_AT_LEAST` was requested for the achievement.',
    }),
  ),
  updateType: Schema.optionalKey(
    Schema.Literals([
      'ACHIEVEMENT_UPDATE_TYPE_UNSPECIFIED',
      'REVEAL',
      'UNLOCK',
      'INCREMENT',
      'SET_STEPS_AT_LEAST',
    ]).annotate({ description: 'The type of update being applied.' }),
  ),
})
  .annotate({ description: 'A request to update an achievement.' })
  .annotate({ identifier: 'AchievementUpdateRequest' })

export type AchievementUpdateRequest = Schema.Schema.Type<typeof AchievementUpdateRequestSchema>

export const AchievementUpdateMultipleRequestSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
    }),
  ),
  updates: Schema.optionalKey(
    Schema.Array(AchievementUpdateRequestSchema).annotate({
      description: 'The individual achievement update requests.',
    }),
  ),
})
  .annotate({ description: 'A list of achievement update requests.' })
  .annotate({ identifier: 'AchievementUpdateMultipleRequest' })

export type AchievementUpdateMultipleRequest = Schema.Schema.Type<
  typeof AchievementUpdateMultipleRequestSchema
>

export const AchievementUpdateResponseSchema = Schema.Struct({
  achievementId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The achievement this update is was applied to.' }),
  ),
  currentState: Schema.optionalKey(
    Schema.Literals([
      'UPDATED_ACHIEVEMENT_STATE_UNSPECIFIED',
      'HIDDEN',
      'REVEALED',
      'UNLOCKED',
    ]).annotate({ description: 'The current state of the achievement.' }),
  ),
  currentSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The current steps recorded for this achievement if it is incremental.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateResponse`.',
    }),
  ),
  newlyUnlocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
    }),
  ),
  updateOccurred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the requested updates actually affected the achievement.',
    }),
  ),
})
  .annotate({ description: 'An updated achievement.' })
  .annotate({ identifier: 'AchievementUpdateResponse' })

export type AchievementUpdateResponse = Schema.Schema.Type<typeof AchievementUpdateResponseSchema>

export const AchievementUpdateMultipleResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleResponse`.',
    }),
  ),
  updatedAchievements: Schema.optionalKey(
    Schema.Array(AchievementUpdateResponseSchema).annotate({
      description: 'The updated state of the achievements.',
    }),
  ),
})
  .annotate({ description: 'Response message for UpdateMultipleAchievements rpc.' })
  .annotate({ identifier: 'AchievementUpdateMultipleResponse' })

export type AchievementUpdateMultipleResponse = Schema.Schema.Type<
  typeof AchievementUpdateMultipleResponseSchema
>

export const ImageAssetSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The height of the asset.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#imageAsset`.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the asset.' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the asset.' })),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The width of the asset.' }),
  ),
})
  .annotate({ description: 'An image asset object.' })
  .annotate({ identifier: 'ImageAsset' })

export type ImageAsset = Schema.Schema.Type<typeof ImageAssetSchema>

export const ApplicationCategorySchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationCategory`.',
    }),
  ),
  primary: Schema.optionalKey(Schema.String.annotate({ description: 'The primary category.' })),
  secondary: Schema.optionalKey(Schema.String.annotate({ description: 'The secondary category.' })),
})
  .annotate({ description: 'An application category object.' })
  .annotate({ identifier: 'ApplicationCategory' })

export type ApplicationCategory = Schema.Schema.Type<typeof ApplicationCategorySchema>

export const InstanceAndroidDetailsSchema = Schema.Struct({
  enablePiracyCheck: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether the anti-piracy check is enabled.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceAndroidDetails`.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Android package name which maps to Google Play URL.' }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that this instance is the default for new installations.',
    }),
  ),
})
  .annotate({ description: 'The Android instance details resource.' })
  .annotate({ identifier: 'InstanceAndroidDetails' })

export type InstanceAndroidDetails = Schema.Schema.Type<typeof InstanceAndroidDetailsSchema>

export const InstanceIosDetailsSchema = Schema.Struct({
  bundleIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bundle identifier.' }),
  ),
  itunesAppId: Schema.optionalKey(Schema.String.annotate({ description: 'iTunes App ID.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceIosDetails`.',
    }),
  ),
  preferredForIpad: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that this instance is the default for new installations on iPad devices.',
    }),
  ),
  preferredForIphone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that this instance is the default for new installations on iPhone devices.',
    }),
  ),
  supportIpad: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to indicate if this instance supports iPad.' }),
  ),
  supportIphone: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to indicate if this instance supports iPhone.' }),
  ),
})
  .annotate({ description: 'The iOS details resource.' })
  .annotate({ identifier: 'InstanceIosDetails' })

export type InstanceIosDetails = Schema.Schema.Type<typeof InstanceIosDetailsSchema>

export const InstanceWebDetailsSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceWebDetails`.',
    }),
  ),
  launchUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Launch URL for the game.' }),
  ),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that this instance is the default for new installations.',
    }),
  ),
})
  .annotate({ description: 'The Web details resource.' })
  .annotate({ identifier: 'InstanceWebDetails' })

export type InstanceWebDetails = Schema.Schema.Type<typeof InstanceWebDetailsSchema>

export const InstanceSchema = Schema.Struct({
  acquisitionUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI which shows where a user can acquire this instance.',
    }),
  ),
  androidInstance: Schema.optionalKey(
    InstanceAndroidDetailsSchema.annotate({
      description: 'Platform dependent details for Android.',
    }),
  ),
  iosInstance: Schema.optionalKey(
    InstanceIosDetailsSchema.annotate({ description: 'Platform dependent details for iOS.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#instance`.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Localized display name.' })),
  platformType: Schema.optionalKey(
    Schema.Literals(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP']).annotate({
      description: 'The platform type.',
    }),
  ),
  realtimePlay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to show if this game instance supports realtime play.',
    }),
  ),
  turnBasedPlay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to show if this game instance supports turn based play.',
    }),
  ),
  webInstance: Schema.optionalKey(
    InstanceWebDetailsSchema.annotate({ description: 'Platform dependent details for Web.' }),
  ),
})
  .annotate({ description: 'The Instance resource.' })
  .annotate({ identifier: 'Instance' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const ApplicationSchema = Schema.Struct({
  achievement_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of achievements visible to the currently authenticated player.',
    }),
  ),
  assets: Schema.optionalKey(
    Schema.Array(ImageAssetSchema).annotate({ description: 'The assets of the application.' }),
  ),
  author: Schema.optionalKey(
    Schema.String.annotate({ description: 'The author of the application.' }),
  ),
  category: Schema.optionalKey(
    ApplicationCategorySchema.annotate({ description: 'The category of the application.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the application.' }),
  ),
  enabledFeatures: Schema.optionalKey(
    Schema.Array(Schema.Literals(['APPLICATION_FEATURE_UNSPECIFIED', 'SNAPSHOTS'])).annotate({
      description: 'A list of features that have been enabled for the application.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the application.' })),
  instances: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({ description: 'The instances of the application.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#application`.',
    }),
  ),
  lastUpdatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last updated timestamp of the application.' }),
  ),
  leaderboard_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of leaderboards visible to the currently authenticated player.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the application.' })),
  themeColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A hint to the client UI for what color to use as an app-themed color. The color is given as an RGB triplet (e.g. "E0E0E0").',
    }),
  ),
})
  .annotate({ description: 'The Application resource.' })
  .annotate({ identifier: 'Application' })

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationPlayerIdSchema = Schema.Struct({
  applicationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The application that this player identifier is for.' }),
  ),
  playerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The player identifier for the application.' }),
  ),
})
  .annotate({ description: 'Primary scoped player identifier for an application.' })
  .annotate({ identifier: 'ApplicationPlayerId' })

export type ApplicationPlayerId = Schema.Schema.Type<typeof ApplicationPlayerIdSchema>

export const ApplicationVerifyResponseSchema = Schema.Struct({
  alternate_player_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An alternate ID that was once used for the player that was issued the auth token used in this request. (This field is not normally populated.)',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationVerifyResponse`.',
    }),
  ),
  player_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the player that was issued the auth token used in this request.',
    }),
  ),
})
  .annotate({ description: 'A third party application verification response resource.' })
  .annotate({ identifier: 'ApplicationVerifyResponse' })

export type ApplicationVerifyResponse = Schema.Schema.Type<typeof ApplicationVerifyResponseSchema>

export const CategorySchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String.annotate({ description: 'The category name.' })),
  experiencePoints: Schema.optionalKey(
    Schema.String.annotate({ description: 'Experience points earned in this category.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#category`.',
    }),
  ),
})
  .annotate({ description: 'Data related to individual game categories.' })
  .annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoryListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description: 'The list of categories with usage data.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#categoryListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token corresponding to the next page of results.' }),
  ),
})
  .annotate({ description: 'A third party list metagame categories response.' })
  .annotate({ identifier: 'CategoryListResponse' })

export type CategoryListResponse = Schema.Schema.Type<typeof CategoryListResponseSchema>

export const EndPointSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL suitable for loading in a web browser for the requested endpoint.',
    }),
  ),
})
  .annotate({ description: 'Container for a URL end point of the requested type.' })
  .annotate({ identifier: 'EndPoint' })

export type EndPoint = Schema.Schema.Type<typeof EndPointSchema>

export const EventPeriodRangeSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodRange`.',
    }),
  ),
  periodEndMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when this update period ends, in millis, since 1970 UTC (Unix Epoch).',
    }),
  ),
  periodStartMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when this update period begins, in millis, since 1970 UTC (Unix Epoch).',
    }),
  ),
})
  .annotate({ description: 'An event period time range.' })
  .annotate({ identifier: 'EventPeriodRange' })

export type EventPeriodRange = Schema.Schema.Type<typeof EventPeriodRangeSchema>

export const EventBatchRecordFailureSchema = Schema.Struct({
  failureCause: Schema.optionalKey(
    Schema.Literals([
      'EVENT_FAILURE_CAUSE_UNSPECIFIED',
      'TOO_LARGE',
      'TIME_PERIOD_EXPIRED',
      'TIME_PERIOD_SHORT',
      'TIME_PERIOD_LONG',
      'ALREADY_UPDATED',
      'RECORD_RATE_HIGH',
    ]).annotate({ description: 'The cause for the update failure.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventBatchRecordFailure`.',
    }),
  ),
  range: Schema.optionalKey(
    EventPeriodRangeSchema.annotate({
      description: 'The time range which was rejected; empty for a request-wide failure.',
    }),
  ),
})
  .annotate({ description: 'A batch update failure resource.' })
  .annotate({ identifier: 'EventBatchRecordFailure' })

export type EventBatchRecordFailure = Schema.Schema.Type<typeof EventBatchRecordFailureSchema>

export const EventChildSchema = Schema.Struct({
  childId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the child event.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventChild`.',
    }),
  ),
})
  .annotate({ description: 'An event child relationship resource.' })
  .annotate({ identifier: 'EventChild' })

export type EventChild = Schema.Schema.Type<typeof EventChildSchema>

export const EventDefinitionSchema = Schema.Struct({
  childEvents: Schema.optionalKey(
    Schema.Array(EventChildSchema).annotate({
      description: 'A list of events that are a child of this event.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of what this event represents.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name to display for the event.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the event.' })),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base URL for the image that represents the event.',
    }),
  ),
  isDefaultImageUrl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the icon image being returned is a default image, or is game-provided.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinition`.',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['EVENT_VISIBILITY_UNSPECIFIED', 'REVEALED', 'HIDDEN']).annotate({
      description: 'The visibility of event being tracked in this definition.',
    }),
  ),
})
  .annotate({ description: 'An event definition resource.' })
  .annotate({ identifier: 'EventDefinition' })

export type EventDefinition = Schema.Schema.Type<typeof EventDefinitionSchema>

export const EventDefinitionListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(EventDefinitionSchema).annotate({ description: 'The event definitions.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinitionListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
})
  .annotate({ description: 'A ListDefinitions response.' })
  .annotate({ identifier: 'EventDefinitionListResponse' })

export type EventDefinitionListResponse = Schema.Schema.Type<
  typeof EventDefinitionListResponseSchema
>

export const EventUpdateRequestSchema = Schema.Struct({
  definitionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the event being modified in this update.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateRequest`.',
    }),
  ),
  updateCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of times this event occurred in this time period.',
    }),
  ),
})
  .annotate({ description: 'An event period update resource.' })
  .annotate({ identifier: 'EventUpdateRequest' })

export type EventUpdateRequest = Schema.Schema.Type<typeof EventUpdateRequestSchema>

export const EventPeriodUpdateSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodUpdate`.',
    }),
  ),
  timePeriod: Schema.optionalKey(
    EventPeriodRangeSchema.annotate({
      description: 'The time period being covered by this update.',
    }),
  ),
  updates: Schema.optionalKey(
    Schema.Array(EventUpdateRequestSchema).annotate({
      description: 'The updates being made for this time period.',
    }),
  ),
})
  .annotate({ description: 'An event period update resource.' })
  .annotate({ identifier: 'EventPeriodUpdate' })

export type EventPeriodUpdate = Schema.Schema.Type<typeof EventPeriodUpdateSchema>

export const EventRecordFailureSchema = Schema.Struct({
  eventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the event that was not updated.' }),
  ),
  failureCause: Schema.optionalKey(
    Schema.Literals([
      'EVENT_UPDATE_FAILURE_CAUSE_UNSPECIFIED',
      'NOT_FOUND',
      'INVALID_UPDATE_VALUE',
    ]).annotate({ description: 'The cause for the update failure.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordFailure`.',
    }),
  ),
})
  .annotate({ description: 'An event update failure resource.' })
  .annotate({ identifier: 'EventRecordFailure' })

export type EventRecordFailure = Schema.Schema.Type<typeof EventRecordFailureSchema>

export const EventRecordRequestSchema = Schema.Struct({
  currentTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request ID used to identify this attempt to record events.',
    }),
  ),
  timePeriods: Schema.optionalKey(
    Schema.Array(EventPeriodUpdateSchema).annotate({
      description: 'A list of the time period updates being made in this request.',
    }),
  ),
})
  .annotate({ description: 'An event period update resource.' })
  .annotate({ identifier: 'EventRecordRequest' })

export type EventRecordRequest = Schema.Schema.Type<typeof EventRecordRequestSchema>

export const PlayerEventSchema = Schema.Struct({
  definitionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the event definition.' }),
  ),
  formattedNumEvents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current number of times this event has occurred, as a string. The formatting of this string depends on the configuration of your event in the Play Games Developer Console.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEvent`.',
    }),
  ),
  numEvents: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current number of times this event has occurred.' }),
  ),
  playerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the player.' })),
})
  .annotate({ description: 'An event status resource.' })
  .annotate({ identifier: 'PlayerEvent' })

export type PlayerEvent = Schema.Schema.Type<typeof PlayerEventSchema>

export const EventUpdateResponseSchema = Schema.Struct({
  batchFailures: Schema.optionalKey(
    Schema.Array(EventBatchRecordFailureSchema).annotate({
      description: 'Any batch-wide failures which occurred applying updates.',
    }),
  ),
  eventFailures: Schema.optionalKey(
    Schema.Array(EventRecordFailureSchema).annotate({
      description: 'Any failures updating a particular event.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateResponse`.',
    }),
  ),
  playerEvents: Schema.optionalKey(
    Schema.Array(PlayerEventSchema).annotate({
      description: 'The current status of any updated events',
    }),
  ),
})
  .annotate({ description: 'An event period update resource.' })
  .annotate({ identifier: 'EventUpdateResponse' })

export type EventUpdateResponse = Schema.Schema.Type<typeof EventUpdateResponseSchema>

export const GetMultipleApplicationPlayerIdsResponseSchema = Schema.Struct({
  playerIds: Schema.optionalKey(
    Schema.Array(ApplicationPlayerIdSchema).annotate({
      description:
        'Output only. The requested applications along with the scoped ids for tha player, if that player has an id for the application. If not, the application is not included in the response.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Response message for GetMultipleApplicationPlayerIds rpc.' })
  .annotate({ identifier: 'GetMultipleApplicationPlayerIdsResponse' })

export type GetMultipleApplicationPlayerIdsResponse = Schema.Schema.Type<
  typeof GetMultipleApplicationPlayerIdsResponseSchema
>

export const LeaderboardSchema = Schema.Struct({
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The icon for the leaderboard.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The leaderboard ID.' })),
  isIconUrlDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the icon image being returned is a default image, or is game-provided.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboard`.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the leaderboard.' })),
  order: Schema.optionalKey(
    Schema.Literals(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']).annotate({
      description: 'How scores are ordered.',
    }),
  ),
})
  .annotate({ description: 'The Leaderboard resource.' })
  .annotate({ identifier: 'Leaderboard' })

export type Leaderboard = Schema.Schema.Type<typeof LeaderboardSchema>

export const PlayerLevelSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLevel`.',
    }),
  ),
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The level for the user.' }),
  ),
  maxExperiencePoints: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum experience points for this level.' }),
  ),
  minExperiencePoints: Schema.optionalKey(
    Schema.String.annotate({ description: 'The minimum experience points for this level.' }),
  ),
})
  .annotate({ description: "1P/3P metadata about a user's level." })
  .annotate({ identifier: 'PlayerLevel' })

export type PlayerLevel = Schema.Schema.Type<typeof PlayerLevelSchema>

export const PlayerExperienceInfoSchema = Schema.Struct({
  currentExperiencePoints: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current number of experience points for the player.',
    }),
  ),
  currentLevel: Schema.optionalKey(
    PlayerLevelSchema.annotate({ description: 'The current level of the player.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerExperienceInfo`.',
    }),
  ),
  lastLevelUpTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
    }),
  ),
  nextLevel: Schema.optionalKey(
    PlayerLevelSchema.annotate({
      description:
        'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
    }),
  ),
})
  .annotate({ description: "1P/3P metadata about the player's experience." })
  .annotate({ identifier: 'PlayerExperienceInfo' })

export type PlayerExperienceInfo = Schema.Schema.Type<typeof PlayerExperienceInfoSchema>

export const ProfileSettingsSchema = Schema.Struct({
  friendsListVisibility: Schema.optionalKey(
    Schema.Literals([
      'FRIENDS_LIST_VISIBILITY_UNSPECIFIED',
      'VISIBLE',
      'REQUEST_REQUIRED',
      'UNAVAILABLE',
    ]),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#profileSettings`.',
    }),
  ),
  profileVisible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the player's profile is visible to the currently signed in player.",
    }),
  ),
})
  .annotate({ description: 'Profile settings' })
  .annotate({ identifier: 'ProfileSettings' })

export type ProfileSettings = Schema.Schema.Type<typeof ProfileSettingsSchema>

export const PlayerSchema = Schema.Struct({
  avatarImageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base URL for the image that represents the player.',
    }),
  ),
  bannerUrlLandscape: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to the landscape mode player banner image.' }),
  ),
  bannerUrlPortrait: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to the portrait mode player banner image.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name to display for the player.' }),
  ),
  experienceInfo: Schema.optionalKey(
    PlayerExperienceInfoSchema.annotate({
      description: 'An object to represent Play Game experience information for the player.',
    }),
  ),
  friendStatus: Schema.optionalKey(
    Schema.Literals(['FRIEND_STATUS_UNSPECIFIED', 'NO_RELATIONSHIP', 'FRIEND']).annotate({
      description:
        'The friend status of the given player, relative to the requester. This is unset if the player is not sharing their friends list with the game.',
    }),
  ),
  gamePlayerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Per-application unique player identifier.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#player`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.Struct({
      familyName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The family name of this player. In some places, this is known as the last name.',
        }),
      ),
      givenName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The given name of this player. In some places, this is known as the first name.',
        }),
      ),
    }).annotate({ description: 'A representation of the individual components of the name.' }),
  ),
  originalPlayerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
    }),
  ),
  playerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the player.' })),
  profileSettings: Schema.optionalKey(
    ProfileSettingsSchema.annotate({
      description:
        "The player's profile settings. Controls whether or not the player's profile is visible to other players.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: "The player's title rewarded for their game activities.",
    }),
  ),
})
  .annotate({ description: 'A Player resource.' })
  .annotate({ identifier: 'Player' })

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const LeaderboardEntrySchema = Schema.Struct({
  formattedScore: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized string for the numerical value of this score.',
    }),
  ),
  formattedScoreRank: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized string for the rank of this score for this leaderboard.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardEntry`.',
    }),
  ),
  player: Schema.optionalKey(
    PlayerSchema.annotate({ description: 'The player who holds this score.' }),
  ),
  scoreRank: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rank of this score for this leaderboard.' }),
  ),
  scoreTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
    }),
  ),
  scoreValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numerical value of this score.' }),
  ),
  timeSpan: Schema.optionalKey(
    Schema.Literals(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']).annotate({
      description: 'The time span of this high score.',
    }),
  ),
  writeTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
    }),
  ),
})
  .annotate({ description: 'The Leaderboard Entry resource.' })
  .annotate({ identifier: 'LeaderboardEntry' })

export type LeaderboardEntry = Schema.Schema.Type<typeof LeaderboardEntrySchema>

export const LeaderboardListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(LeaderboardSchema).annotate({ description: 'The leaderboards.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token corresponding to the next page of results.' }),
  ),
})
  .annotate({ description: 'A list of leaderboard objects.' })
  .annotate({ identifier: 'LeaderboardListResponse' })

export type LeaderboardListResponse = Schema.Schema.Type<typeof LeaderboardListResponseSchema>

export const LeaderboardScoreRankSchema = Schema.Struct({
  formattedNumScores: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of scores in the leaderboard as a string.' }),
  ),
  formattedRank: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rank in the leaderboard as a string.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScoreRank`.',
    }),
  ),
  numScores: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of scores in the leaderboard.' }),
  ),
  rank: Schema.optionalKey(Schema.String.annotate({ description: 'The rank in the leaderboard.' })),
})
  .annotate({ description: 'A score rank in a leaderboard.' })
  .annotate({ identifier: 'LeaderboardScoreRank' })

export type LeaderboardScoreRank = Schema.Schema.Type<typeof LeaderboardScoreRankSchema>

export const LeaderboardScoresSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(LeaderboardEntrySchema).annotate({
      description: 'The scores in the leaderboard.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScores`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
  numScores: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total number of scores in the leaderboard.' }),
  ),
  playerScore: Schema.optionalKey(
    LeaderboardEntrySchema.annotate({
      description:
        "The score of the requesting player on the leaderboard. The player's score may appear both here and in the list of scores above. If you are viewing a public leaderboard and the player is not sharing their gameplay information publicly, the `scoreRank`and `formattedScoreRank` values will not be present.",
    }),
  ),
  prevPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pagination token for the previous page of results.',
    }),
  ),
})
  .annotate({ description: 'A ListScores response.' })
  .annotate({ identifier: 'LeaderboardScores' })

export type LeaderboardScores = Schema.Schema.Type<typeof LeaderboardScoresSchema>

export const MetagameConfigSchema = Schema.Struct({
  currentVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Current version of the metagame configuration data. When this data is updated, the version number will be increased by one.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#metagameConfig`.',
    }),
  ),
  playerLevels: Schema.optionalKey(
    Schema.Array(PlayerLevelSchema).annotate({ description: 'The list of player levels.' }),
  ),
})
  .annotate({ description: 'The metagame config resource' })
  .annotate({ identifier: 'MetagameConfig' })

export type MetagameConfig = Schema.Schema.Type<typeof MetagameConfigSchema>

export const PlayerAchievementSchema = Schema.Struct({
  achievementState: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED']).annotate({
      description: 'The state of the achievement.',
    }),
  ),
  currentSteps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The current steps for an incremental achievement.',
    }),
  ),
  experiencePoints: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Experience points earned for the achievement. This field is absent for achievements that have not yet been unlocked and 0 for achievements that have been unlocked by testers but that are unpublished.',
    }),
  ),
  formattedCurrentStepsString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current steps for an incremental achievement as a string.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the achievement.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievement`.',
    }),
  ),
  lastUpdatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the last modification to this achievement's state.",
    }),
  ),
})
  .annotate({ description: 'An achievement object.' })
  .annotate({ identifier: 'PlayerAchievement' })

export type PlayerAchievement = Schema.Schema.Type<typeof PlayerAchievementSchema>

export const PlayerAchievementListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(PlayerAchievementSchema).annotate({ description: 'The achievements.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievementListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token corresponding to the next page of results.' }),
  ),
})
  .annotate({ description: 'A list of achievement objects.' })
  .annotate({ identifier: 'PlayerAchievementListResponse' })

export type PlayerAchievementListResponse = Schema.Schema.Type<
  typeof PlayerAchievementListResponseSchema
>

export const PlayerEventListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(PlayerEventSchema).annotate({ description: 'The player events.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEventListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
})
  .annotate({ description: 'A ListByPlayer response.' })
  .annotate({ identifier: 'PlayerEventListResponse' })

export type PlayerEventListResponse = Schema.Schema.Type<typeof PlayerEventListResponseSchema>

export const PlayerLeaderboardScoreSchema = Schema.Struct({
  friendsRank: Schema.optionalKey(
    LeaderboardScoreRankSchema.annotate({
      description: 'The rank of the score in the friends collection for this leaderboard.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScore`.',
    }),
  ),
  leaderboard_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the leaderboard this score is in.' }),
  ),
  publicRank: Schema.optionalKey(
    LeaderboardScoreRankSchema.annotate({
      description:
        'The public rank of the score in this leaderboard. This object will not be present if the user is not sharing their scores publicly.',
    }),
  ),
  scoreString: Schema.optionalKey(
    Schema.String.annotate({ description: 'The formatted value of this score.' }),
  ),
  scoreTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
    }),
  ),
  scoreValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numerical value of this score.' }),
  ),
  socialRank: Schema.optionalKey(
    LeaderboardScoreRankSchema.annotate({
      description: 'The social rank of the score in this leaderboard.',
    }),
  ),
  timeSpan: Schema.optionalKey(
    Schema.Literals(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']).annotate({
      description: 'The time span of this score.',
    }),
  ),
  writeTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
    }),
  ),
})
  .annotate({ description: 'A player leaderboard score object.' })
  .annotate({ identifier: 'PlayerLeaderboardScore' })

export type PlayerLeaderboardScore = Schema.Schema.Type<typeof PlayerLeaderboardScoreSchema>

export const PlayerLeaderboardScoreListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(PlayerLeaderboardScoreSchema).annotate({ description: 'The leaderboard scores.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScoreListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
  player: Schema.optionalKey(
    PlayerSchema.annotate({ description: 'The Player resources for the owner of this score.' }),
  ),
})
  .annotate({ description: 'A list of player leaderboard scores.' })
  .annotate({ identifier: 'PlayerLeaderboardScoreListResponse' })

export type PlayerLeaderboardScoreListResponse = Schema.Schema.Type<
  typeof PlayerLeaderboardScoreListResponseSchema
>

export const PlayerListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(PlayerSchema).annotate({ description: 'The players.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token corresponding to the next page of results.' }),
  ),
})
  .annotate({ description: 'A third party player list response.' })
  .annotate({ identifier: 'PlayerListResponse' })

export type PlayerListResponse = Schema.Schema.Type<typeof PlayerListResponseSchema>

export const PlayerScoreSchema = Schema.Struct({
  formattedScore: Schema.optionalKey(
    Schema.String.annotate({ description: 'The formatted score for this player score.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScore`.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.String.annotate({ description: 'The numerical value for this player score.' }),
  ),
  scoreTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
    }),
  ),
  timeSpan: Schema.optionalKey(
    Schema.Literals(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']).annotate({
      description: 'The time span for this player score.',
    }),
  ),
})
  .annotate({ description: 'A player score.' })
  .annotate({ identifier: 'PlayerScore' })

export type PlayerScore = Schema.Schema.Type<typeof PlayerScoreSchema>

export const PlayerScoreResponseSchema = Schema.Struct({
  beatenScoreTimeSpans: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
    ).annotate({
      description:
        'The time spans where the submitted score is better than the existing score for that time span.',
    }),
  ),
  formattedScore: Schema.optionalKey(
    Schema.String.annotate({ description: 'The formatted value of the submitted score.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreResponse`.',
    }),
  ),
  leaderboardId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The leaderboard ID that this score was submitted to.' }),
  ),
  scoreTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
    }),
  ),
  unbeatenScores: Schema.optionalKey(
    Schema.Array(PlayerScoreSchema).annotate({
      description:
        "The scores in time spans that have not been beaten. As an example, the submitted score may be better than the player's `DAILY` score, but not better than the player's scores for the `WEEKLY` or `ALL_TIME` time spans.",
    }),
  ),
})
  .annotate({ description: 'A list of leaderboard entry resources.' })
  .annotate({ identifier: 'PlayerScoreResponse' })

export type PlayerScoreResponse = Schema.Schema.Type<typeof PlayerScoreResponseSchema>

export const PlayerScoreListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreListResponse`.',
    }),
  ),
  submittedScores: Schema.optionalKey(
    Schema.Array(PlayerScoreResponseSchema).annotate({
      description: 'The score submissions statuses.',
    }),
  ),
})
  .annotate({ description: 'A list of score submission statuses.' })
  .annotate({ identifier: 'PlayerScoreListResponse' })

export type PlayerScoreListResponse = Schema.Schema.Type<typeof PlayerScoreListResponseSchema>

export const ScoreSubmissionSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#scoreSubmission`.',
    }),
  ),
  leaderboardId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The leaderboard this score is being submitted to.' }),
  ),
  score: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new score being submitted.' }),
  ),
  scoreTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Signature Values will contain URI-safe characters as defined by section 2.3 of RFC 3986.',
    }),
  ),
})
  .annotate({ description: 'A request to submit a score to leaderboards.' })
  .annotate({ identifier: 'ScoreSubmission' })

export type ScoreSubmission = Schema.Schema.Type<typeof ScoreSubmissionSchema>

export const PlayerScoreSubmissionListSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
    }),
  ),
  scores: Schema.optionalKey(
    Schema.Array(ScoreSubmissionSchema).annotate({ description: 'The score submissions.' }),
  ),
})
  .annotate({ description: 'A list of score submission requests.' })
  .annotate({ identifier: 'PlayerScoreSubmissionList' })

export type PlayerScoreSubmissionList = Schema.Schema.Type<typeof PlayerScoreSubmissionListSchema>

export const RevisionCheckResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the API this client revision should use when calling API methods.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#revisionCheckResponse`.',
    }),
  ),
  revisionStatus: Schema.optionalKey(
    Schema.Literals(['REVISION_STATUS_UNSPECIFIED', 'OK', 'DEPRECATED', 'INVALID']).annotate({
      description: 'The result of the revision check.',
    }),
  ),
})
  .annotate({ description: 'A third party checking a revision response.' })
  .annotate({ identifier: 'RevisionCheckResponse' })

export type RevisionCheckResponse = Schema.Schema.Type<typeof RevisionCheckResponseSchema>

export const ScopedPlayerIdsSchema = Schema.Struct({
  developerPlayerKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the player across all games of the given developer. Every player has the same developer_player_key in all games of one developer. Developer player key changes for the game if the game is transferred to another developer. Note that game_player_id will stay unchanged.',
    }),
  ),
  gamePlayerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Game-scoped player identifier. This is the same id that is returned in GetPlayer game_player_id field.',
    }),
  ),
})
  .annotate({ description: 'Scoped player identifiers.' })
  .annotate({ identifier: 'ScopedPlayerIds' })

export type ScopedPlayerIds = Schema.Schema.Type<typeof ScopedPlayerIdsSchema>

export const SnapshotImageSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The height of the image.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotImage`.',
    }),
  ),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the image.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the image. This URL may be invalidated at any time and should not be cached.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The width of the image.' }),
  ),
})
  .annotate({ description: 'An image of a snapshot.' })
  .annotate({ identifier: 'SnapshotImage' })

export type SnapshotImage = Schema.Schema.Type<typeof SnapshotImageSchema>

export const SnapshotSchema = Schema.Struct({
  coverImage: Schema.optionalKey(
    SnapshotImageSchema.annotate({
      description: 'The cover image of this snapshot. May be absent if there is no image.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this snapshot.' }),
  ),
  driveId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the file underlying this snapshot in the Drive API. Only present if the snapshot is a view on a Drive file and the file is owned by the caller.',
    }),
  ),
  durationMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration associated with this snapshot, in millis.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the snapshot.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshot`.',
    }),
  ),
  lastModifiedMillis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp (in millis since Unix epoch) of the last modification to this snapshot.',
    }),
  ),
  progressValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The progress value (64-bit integer set by developer) associated with this snapshot.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of this snapshot.' })),
  type: Schema.optionalKey(
    Schema.Literals(['SNAPSHOT_TYPE_UNSPECIFIED', 'SAVE_GAME']).annotate({
      description: 'The type of this snapshot.',
    }),
  ),
  uniqueName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique name provided when the snapshot was created.',
    }),
  ),
})
  .annotate({ description: 'An snapshot object.' })
  .annotate({ identifier: 'Snapshot' })

export type Snapshot = Schema.Schema.Type<typeof SnapshotSchema>

export const SnapshotListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(SnapshotSchema).annotate({ description: 'The snapshots.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token corresponding to the next page of results. If there are no more results, the token is omitted.',
    }),
  ),
})
  .annotate({ description: 'A third party list snapshots response.' })
  .annotate({ identifier: 'SnapshotListResponse' })

export type SnapshotListResponse = Schema.Schema.Type<typeof SnapshotListResponseSchema>

export const StatsResponseSchema = Schema.Struct({
  avg_session_length_minutes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Average session length in minutes of the player. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
    }),
  ),
  churn_probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The probability of the player not returning to play the game in the next day. E.g., 0, 0.1, 0.5, ..., 1.0. Not populated if there is not enough information.',
    }),
  ),
  days_since_last_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days since the player last played this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
    }),
  ),
  high_spender_probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The probability of the player going to spend beyond a threshold amount of money. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#statsResponse`.',
    }),
  ),
  num_purchases: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of in-app purchases made by the player in this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
    }),
  ),
  num_sessions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The approximate number of sessions of the player within the last 28 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
    }),
  ),
  num_sessions_percentile: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The approximation of the sessions percentile of the player within the last 30 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
    }),
  ),
  spend_percentile: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The approximate spend percentile of the player in this game. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
    }),
  ),
  spend_probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The probability of the player going to spend the game in the next seven days. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
    }),
  ),
  total_spend_next_28_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The predicted amount of money that the player going to spend in the next 28 days. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
    }),
  ),
})
  .annotate({ description: 'A third party stats resource.' })
  .annotate({ identifier: 'StatsResponse' })

export type StatsResponse = Schema.Schema.Type<typeof StatsResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
