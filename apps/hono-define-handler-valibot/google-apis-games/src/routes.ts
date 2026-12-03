import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AchievementDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      achievementType: v.pipe(
        v.picklist(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']),
        v.description('The type of the achievement.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the achievement.')),
      experiencePoints: v.pipe(
        v.string(),
        v.description('Experience points which will be earned when unlocking this achievement.'),
      ),
      formattedTotalSteps: v.pipe(
        v.string(),
        v.description('The total steps for an incremental achievement as a string.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the achievement.')),
      initialState: v.pipe(
        v.picklist(['INITIAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED']),
        v.description('The initial state of the achievement.'),
      ),
      isRevealedIconUrlDefault: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the revealed icon image being returned is a default image, or is provided by the game.',
        ),
      ),
      isUnlockedIconUrlDefault: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the unlocked icon image being returned is a default image, or is game-provided.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinition`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the achievement.')),
      revealedIconUrl: v.pipe(
        v.string(),
        v.description('The image URL for the revealed achievement icon.'),
      ),
      totalSteps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total steps for an incremental achievement.'),
      ),
      unlockedIconUrl: v.pipe(
        v.string(),
        v.description('The image URL for the unlocked achievement icon.'),
      ),
    }),
  ),
  v.description('An achievement definition object.'),
)

export type AchievementDefinition = v.InferOutput<typeof AchievementDefinitionSchema>

export const AchievementDefinitionsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(AchievementDefinitionSchema),
        v.description('The achievement definitions.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinitionsListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token corresponding to the next page of results.'),
      ),
    }),
  ),
  v.description('A list of achievement definition objects.'),
)

export type AchievementDefinitionsListResponse = v.InferOutput<
  typeof AchievementDefinitionsListResponseSchema
>

export const AchievementIncrementResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentSteps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The current steps recorded for this incremental achievement.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementIncrementResponse`.',
        ),
      ),
      newlyUnlocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
        ),
      ),
    }),
  ),
  v.description('An achievement increment response'),
)

export type AchievementIncrementResponse = v.InferOutput<typeof AchievementIncrementResponseSchema>

export const AchievementRevealResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentState: v.pipe(
        v.picklist(['REVEAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'REVEALED', 'UNLOCKED']),
        v.description(
          'The current state of the achievement for which a reveal was attempted. This might be `UNLOCKED` if the achievement was already unlocked.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementRevealResponse`.',
        ),
      ),
    }),
  ),
  v.description('An achievement reveal response'),
)

export type AchievementRevealResponse = v.InferOutput<typeof AchievementRevealResponseSchema>

export const AchievementSetStepsAtLeastResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentSteps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The current steps recorded for this incremental achievement.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementSetStepsAtLeastResponse`.',
        ),
      ),
      newlyUnlocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
        ),
      ),
    }),
  ),
  v.description('An achievement set steps at least response.'),
)

export type AchievementSetStepsAtLeastResponse = v.InferOutput<
  typeof AchievementSetStepsAtLeastResponseSchema
>

export const AchievementUnlockResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUnlockResponse`.',
        ),
      ),
      newlyUnlocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
        ),
      ),
    }),
  ),
  v.description('An achievement unlock response'),
)

export type AchievementUnlockResponse = v.InferOutput<typeof AchievementUnlockResponseSchema>

export const GamesAchievementIncrementSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementIncrement`.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description('The requestId associated with an increment to an achievement.'),
      ),
      steps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of steps to be incremented.'),
      ),
    }),
  ),
  v.description('The payload to request to increment an achievement.'),
)

export type GamesAchievementIncrement = v.InferOutput<typeof GamesAchievementIncrementSchema>

export const GamesAchievementSetStepsAtLeastSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementSetStepsAtLeast`.',
        ),
      ),
      steps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The minimum number of steps for the achievement to be set to.'),
      ),
    }),
  ),
  v.description('The payload to request to increment an achievement.'),
)

export type GamesAchievementSetStepsAtLeast = v.InferOutput<
  typeof GamesAchievementSetStepsAtLeastSchema
>

export const AchievementUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      achievementId: v.pipe(
        v.string(),
        v.description('The achievement this update is being applied to.'),
      ),
      incrementPayload: v.pipe(
        GamesAchievementIncrementSchema,
        v.description(
          'The payload if an update of type `INCREMENT` was requested for the achievement.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateRequest`.',
        ),
      ),
      setStepsAtLeastPayload: v.pipe(
        GamesAchievementSetStepsAtLeastSchema,
        v.description(
          'The payload if an update of type `SET_STEPS_AT_LEAST` was requested for the achievement.',
        ),
      ),
      updateType: v.pipe(
        v.picklist([
          'ACHIEVEMENT_UPDATE_TYPE_UNSPECIFIED',
          'REVEAL',
          'UNLOCK',
          'INCREMENT',
          'SET_STEPS_AT_LEAST',
        ]),
        v.description('The type of update being applied.'),
      ),
    }),
  ),
  v.description('A request to update an achievement.'),
)

export type AchievementUpdateRequest = v.InferOutput<typeof AchievementUpdateRequestSchema>

export const AchievementUpdateMultipleRequestSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
        ),
      ),
      updates: v.pipe(
        v.array(AchievementUpdateRequestSchema),
        v.description('The individual achievement update requests.'),
      ),
    }),
  ),
  v.description('A list of achievement update requests.'),
)

export type AchievementUpdateMultipleRequest = v.InferOutput<
  typeof AchievementUpdateMultipleRequestSchema
>

export const AchievementUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      achievementId: v.pipe(
        v.string(),
        v.description('The achievement this update is was applied to.'),
      ),
      currentState: v.pipe(
        v.picklist(['UPDATED_ACHIEVEMENT_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED']),
        v.description('The current state of the achievement.'),
      ),
      currentSteps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The current steps recorded for this achievement if it is incremental.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateResponse`.',
        ),
      ),
      newlyUnlocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
        ),
      ),
      updateOccurred: v.pipe(
        v.boolean(),
        v.description('Whether the requested updates actually affected the achievement.'),
      ),
    }),
  ),
  v.description('An updated achievement.'),
)

export type AchievementUpdateResponse = v.InferOutput<typeof AchievementUpdateResponseSchema>

export const AchievementUpdateMultipleResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleResponse`.',
        ),
      ),
      updatedAchievements: v.pipe(
        v.array(AchievementUpdateResponseSchema),
        v.description('The updated state of the achievements.'),
      ),
    }),
  ),
  v.description('Response message for UpdateMultipleAchievements rpc.'),
)

export type AchievementUpdateMultipleResponse = v.InferOutput<
  typeof AchievementUpdateMultipleResponseSchema
>

export const ImageAssetSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the asset.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#imageAsset`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the asset.')),
      url: v.pipe(v.string(), v.description('The URL of the asset.')),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the asset.'),
      ),
    }),
  ),
  v.description('An image asset object.'),
)

export type ImageAsset = v.InferOutput<typeof ImageAssetSchema>

export const ApplicationCategorySchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationCategory`.',
        ),
      ),
      primary: v.pipe(v.string(), v.description('The primary category.')),
      secondary: v.pipe(v.string(), v.description('The secondary category.')),
    }),
  ),
  v.description('An application category object.'),
)

export type ApplicationCategory = v.InferOutput<typeof ApplicationCategorySchema>

export const InstanceAndroidDetailsSchema = v.pipe(
  v.partial(
    v.object({
      enablePiracyCheck: v.pipe(
        v.boolean(),
        v.description('Flag indicating whether the anti-piracy check is enabled.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceAndroidDetails`.',
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description('Android package name which maps to Google Play URL.'),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description('Indicates that this instance is the default for new installations.'),
      ),
    }),
  ),
  v.description('The Android instance details resource.'),
)

export type InstanceAndroidDetails = v.InferOutput<typeof InstanceAndroidDetailsSchema>

export const InstanceIosDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bundleIdentifier: v.pipe(v.string(), v.description('Bundle identifier.')),
      itunesAppId: v.pipe(v.string(), v.description('iTunes App ID.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceIosDetails`.',
        ),
      ),
      preferredForIpad: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that this instance is the default for new installations on iPad devices.',
        ),
      ),
      preferredForIphone: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that this instance is the default for new installations on iPhone devices.',
        ),
      ),
      supportIpad: v.pipe(
        v.boolean(),
        v.description('Flag to indicate if this instance supports iPad.'),
      ),
      supportIphone: v.pipe(
        v.boolean(),
        v.description('Flag to indicate if this instance supports iPhone.'),
      ),
    }),
  ),
  v.description('The iOS details resource.'),
)

export type InstanceIosDetails = v.InferOutput<typeof InstanceIosDetailsSchema>

export const InstanceWebDetailsSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceWebDetails`.',
        ),
      ),
      launchUrl: v.pipe(v.string(), v.description('Launch URL for the game.')),
      preferred: v.pipe(
        v.boolean(),
        v.description('Indicates that this instance is the default for new installations.'),
      ),
    }),
  ),
  v.description('The Web details resource.'),
)

export type InstanceWebDetails = v.InferOutput<typeof InstanceWebDetailsSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      acquisitionUri: v.pipe(
        v.string(),
        v.description('URI which shows where a user can acquire this instance.'),
      ),
      androidInstance: v.pipe(
        InstanceAndroidDetailsSchema,
        v.description('Platform dependent details for Android.'),
      ),
      iosInstance: v.pipe(
        InstanceIosDetailsSchema,
        v.description('Platform dependent details for iOS.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instance`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Localized display name.')),
      platformType: v.pipe(
        v.picklist(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP']),
        v.description('The platform type.'),
      ),
      realtimePlay: v.pipe(
        v.boolean(),
        v.description('Flag to show if this game instance supports realtime play.'),
      ),
      turnBasedPlay: v.pipe(
        v.boolean(),
        v.description('Flag to show if this game instance supports turn based play.'),
      ),
      webInstance: v.pipe(
        InstanceWebDetailsSchema,
        v.description('Platform dependent details for Web.'),
      ),
    }),
  ),
  v.description('The Instance resource.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      achievement_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of achievements visible to the currently authenticated player.'),
      ),
      assets: v.pipe(v.array(ImageAssetSchema), v.description('The assets of the application.')),
      author: v.pipe(v.string(), v.description('The author of the application.')),
      category: v.pipe(
        ApplicationCategorySchema,
        v.description('The category of the application.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the application.')),
      enabledFeatures: v.pipe(
        v.array(v.picklist(['APPLICATION_FEATURE_UNSPECIFIED', 'SNAPSHOTS'])),
        v.description('A list of features that have been enabled for the application.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the application.')),
      instances: v.pipe(
        v.array(InstanceSchema),
        v.description('The instances of the application.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#application`.',
        ),
      ),
      lastUpdatedTimestamp: v.pipe(
        v.string(),
        v.description('The last updated timestamp of the application.'),
      ),
      leaderboard_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of leaderboards visible to the currently authenticated player.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the application.')),
      themeColor: v.pipe(
        v.string(),
        v.description(
          'A hint to the client UI for what color to use as an app-themed color. The color is given as an RGB triplet (e.g. "E0E0E0").',
        ),
      ),
    }),
  ),
  v.description('The Application resource.'),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationPlayerIdSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.description('The application that this player identifier is for.'),
      ),
      playerId: v.pipe(v.string(), v.description('The player identifier for the application.')),
    }),
  ),
  v.description('Primary scoped player identifier for an application.'),
)

export type ApplicationPlayerId = v.InferOutput<typeof ApplicationPlayerIdSchema>

export const ApplicationVerifyResponseSchema = v.pipe(
  v.partial(
    v.object({
      alternate_player_id: v.pipe(
        v.string(),
        v.description(
          'An alternate ID that was once used for the player that was issued the auth token used in this request. (This field is not normally populated.)',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationVerifyResponse`.',
        ),
      ),
      player_id: v.pipe(
        v.string(),
        v.description('The ID of the player that was issued the auth token used in this request.'),
      ),
    }),
  ),
  v.description('A third party application verification response resource.'),
)

export type ApplicationVerifyResponse = v.InferOutput<typeof ApplicationVerifyResponseSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(v.string(), v.description('The category name.')),
      experiencePoints: v.pipe(
        v.string(),
        v.description('Experience points earned in this category.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#category`.',
        ),
      ),
    }),
  ),
  v.description('Data related to individual game categories.'),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(CategorySchema),
        v.description('The list of categories with usage data.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#categoryListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token corresponding to the next page of results.'),
      ),
    }),
  ),
  v.description('A third party list metagame categories response.'),
)

export type CategoryListResponse = v.InferOutput<typeof CategoryListResponseSchema>

export const EndPointSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('A URL suitable for loading in a web browser for the requested endpoint.'),
      ),
    }),
  ),
  v.description('Container for a URL end point of the requested type.'),
)

export type EndPoint = v.InferOutput<typeof EndPointSchema>

export const EventPeriodRangeSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodRange`.',
        ),
      ),
      periodEndMillis: v.pipe(
        v.string(),
        v.description(
          'The time when this update period ends, in millis, since 1970 UTC (Unix Epoch).',
        ),
      ),
      periodStartMillis: v.pipe(
        v.string(),
        v.description(
          'The time when this update period begins, in millis, since 1970 UTC (Unix Epoch).',
        ),
      ),
    }),
  ),
  v.description('An event period time range.'),
)

export type EventPeriodRange = v.InferOutput<typeof EventPeriodRangeSchema>

export const EventBatchRecordFailureSchema = v.pipe(
  v.partial(
    v.object({
      failureCause: v.pipe(
        v.picklist([
          'EVENT_FAILURE_CAUSE_UNSPECIFIED',
          'TOO_LARGE',
          'TIME_PERIOD_EXPIRED',
          'TIME_PERIOD_SHORT',
          'TIME_PERIOD_LONG',
          'ALREADY_UPDATED',
          'RECORD_RATE_HIGH',
        ]),
        v.description('The cause for the update failure.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventBatchRecordFailure`.',
        ),
      ),
      range: v.pipe(
        EventPeriodRangeSchema,
        v.description('The time range which was rejected; empty for a request-wide failure.'),
      ),
    }),
  ),
  v.description('A batch update failure resource.'),
)

export type EventBatchRecordFailure = v.InferOutput<typeof EventBatchRecordFailureSchema>

export const EventChildSchema = v.pipe(
  v.partial(
    v.object({
      childId: v.pipe(v.string(), v.description('The ID of the child event.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventChild`.',
        ),
      ),
    }),
  ),
  v.description('An event child relationship resource.'),
)

export type EventChild = v.InferOutput<typeof EventChildSchema>

export const EventDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      childEvents: v.pipe(
        v.array(EventChildSchema),
        v.description('A list of events that are a child of this event.'),
      ),
      description: v.pipe(v.string(), v.description('Description of what this event represents.')),
      displayName: v.pipe(v.string(), v.description('The name to display for the event.')),
      id: v.pipe(v.string(), v.description('The ID of the event.')),
      imageUrl: v.pipe(
        v.string(),
        v.description('The base URL for the image that represents the event.'),
      ),
      isDefaultImageUrl: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinition`.',
        ),
      ),
      visibility: v.pipe(
        v.picklist(['EVENT_VISIBILITY_UNSPECIFIED', 'REVEALED', 'HIDDEN']),
        v.description('The visibility of event being tracked in this definition.'),
      ),
    }),
  ),
  v.description('An event definition resource.'),
)

export type EventDefinition = v.InferOutput<typeof EventDefinitionSchema>

export const EventDefinitionListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(EventDefinitionSchema), v.description('The event definitions.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinitionListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
    }),
  ),
  v.description('A ListDefinitions response.'),
)

export type EventDefinitionListResponse = v.InferOutput<typeof EventDefinitionListResponseSchema>

export const EventUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      definitionId: v.pipe(
        v.string(),
        v.description('The ID of the event being modified in this update.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateRequest`.',
        ),
      ),
      updateCount: v.pipe(
        v.string(),
        v.description('The number of times this event occurred in this time period.'),
      ),
    }),
  ),
  v.description('An event period update resource.'),
)

export type EventUpdateRequest = v.InferOutput<typeof EventUpdateRequestSchema>

export const EventPeriodUpdateSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodUpdate`.',
        ),
      ),
      timePeriod: v.pipe(
        EventPeriodRangeSchema,
        v.description('The time period being covered by this update.'),
      ),
      updates: v.pipe(
        v.array(EventUpdateRequestSchema),
        v.description('The updates being made for this time period.'),
      ),
    }),
  ),
  v.description('An event period update resource.'),
)

export type EventPeriodUpdate = v.InferOutput<typeof EventPeriodUpdateSchema>

export const EventRecordFailureSchema = v.pipe(
  v.partial(
    v.object({
      eventId: v.pipe(v.string(), v.description('The ID of the event that was not updated.')),
      failureCause: v.pipe(
        v.picklist(['EVENT_UPDATE_FAILURE_CAUSE_UNSPECIFIED', 'NOT_FOUND', 'INVALID_UPDATE_VALUE']),
        v.description('The cause for the update failure.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordFailure`.',
        ),
      ),
    }),
  ),
  v.description('An event update failure resource.'),
)

export type EventRecordFailure = v.InferOutput<typeof EventRecordFailureSchema>

export const EventRecordRequestSchema = v.pipe(
  v.partial(
    v.object({
      currentTimeMillis: v.pipe(
        v.string(),
        v.description(
          'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description('The request ID used to identify this attempt to record events.'),
      ),
      timePeriods: v.pipe(
        v.array(EventPeriodUpdateSchema),
        v.description('A list of the time period updates being made in this request.'),
      ),
    }),
  ),
  v.description('An event period update resource.'),
)

export type EventRecordRequest = v.InferOutput<typeof EventRecordRequestSchema>

export const PlayerEventSchema = v.pipe(
  v.partial(
    v.object({
      definitionId: v.pipe(v.string(), v.description('The ID of the event definition.')),
      formattedNumEvents: v.pipe(
        v.string(),
        v.description(
          'The current number of times this event has occurred, as a string. The formatting of this string depends on the configuration of your event in the Play Games Developer Console.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEvent`.',
        ),
      ),
      numEvents: v.pipe(
        v.string(),
        v.description('The current number of times this event has occurred.'),
      ),
      playerId: v.pipe(v.string(), v.description('The ID of the player.')),
    }),
  ),
  v.description('An event status resource.'),
)

export type PlayerEvent = v.InferOutput<typeof PlayerEventSchema>

export const EventUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchFailures: v.pipe(
        v.array(EventBatchRecordFailureSchema),
        v.description('Any batch-wide failures which occurred applying updates.'),
      ),
      eventFailures: v.pipe(
        v.array(EventRecordFailureSchema),
        v.description('Any failures updating a particular event.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateResponse`.',
        ),
      ),
      playerEvents: v.pipe(
        v.array(PlayerEventSchema),
        v.description('The current status of any updated events'),
      ),
    }),
  ),
  v.description('An event period update resource.'),
)

export type EventUpdateResponse = v.InferOutput<typeof EventUpdateResponseSchema>

export const GetMultipleApplicationPlayerIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      playerIds: v.pipe(
        v.array(ApplicationPlayerIdSchema),
        v.description(
          'Output only. The requested applications along with the scoped ids for tha player, if that player has an id for the application. If not, the application is not included in the response.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Response message for GetMultipleApplicationPlayerIds rpc.'),
)

export type GetMultipleApplicationPlayerIdsResponse = v.InferOutput<
  typeof GetMultipleApplicationPlayerIdsResponseSchema
>

export const LeaderboardSchema = v.pipe(
  v.partial(
    v.object({
      iconUrl: v.pipe(v.string(), v.description('The icon for the leaderboard.')),
      id: v.pipe(v.string(), v.description('The leaderboard ID.')),
      isIconUrlDefault: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboard`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the leaderboard.')),
      order: v.pipe(
        v.picklist(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
        v.description('How scores are ordered.'),
      ),
    }),
  ),
  v.description('The Leaderboard resource.'),
)

export type Leaderboard = v.InferOutput<typeof LeaderboardSchema>

export const PlayerLevelSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLevel`.',
        ),
      ),
      level: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The level for the user.'),
      ),
      maxExperiencePoints: v.pipe(
        v.string(),
        v.description('The maximum experience points for this level.'),
      ),
      minExperiencePoints: v.pipe(
        v.string(),
        v.description('The minimum experience points for this level.'),
      ),
    }),
  ),
  v.description("1P/3P metadata about a user's level."),
)

export type PlayerLevel = v.InferOutput<typeof PlayerLevelSchema>

export const PlayerExperienceInfoSchema = v.pipe(
  v.partial(
    v.object({
      currentExperiencePoints: v.pipe(
        v.string(),
        v.description('The current number of experience points for the player.'),
      ),
      currentLevel: v.pipe(PlayerLevelSchema, v.description('The current level of the player.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerExperienceInfo`.',
        ),
      ),
      lastLevelUpTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
        ),
      ),
      nextLevel: v.pipe(
        PlayerLevelSchema,
        v.description(
          'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
        ),
      ),
    }),
  ),
  v.description("1P/3P metadata about the player's experience."),
)

export type PlayerExperienceInfo = v.InferOutput<typeof PlayerExperienceInfoSchema>

export const ProfileSettingsSchema = v.pipe(
  v.partial(
    v.object({
      friendsListVisibility: v.picklist([
        'FRIENDS_LIST_VISIBILITY_UNSPECIFIED',
        'VISIBLE',
        'REQUEST_REQUIRED',
        'UNAVAILABLE',
      ]),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#profileSettings`.',
        ),
      ),
      profileVisible: v.pipe(
        v.boolean(),
        v.description("Whether the player's profile is visible to the currently signed in player."),
      ),
    }),
  ),
  v.description('Profile settings'),
)

export type ProfileSettings = v.InferOutput<typeof ProfileSettingsSchema>

export const PlayerSchema = v.pipe(
  v.partial(
    v.object({
      avatarImageUrl: v.pipe(
        v.string(),
        v.description('The base URL for the image that represents the player.'),
      ),
      bannerUrlLandscape: v.pipe(
        v.string(),
        v.description('The url to the landscape mode player banner image.'),
      ),
      bannerUrlPortrait: v.pipe(
        v.string(),
        v.description('The url to the portrait mode player banner image.'),
      ),
      displayName: v.pipe(v.string(), v.description('The name to display for the player.')),
      experienceInfo: v.pipe(
        PlayerExperienceInfoSchema,
        v.description('An object to represent Play Game experience information for the player.'),
      ),
      friendStatus: v.pipe(
        v.picklist(['FRIEND_STATUS_UNSPECIFIED', 'NO_RELATIONSHIP', 'FRIEND']),
        v.description(
          'The friend status of the given player, relative to the requester. This is unset if the player is not sharing their friends list with the game.',
        ),
      ),
      gamePlayerId: v.pipe(v.string(), v.description('Per-application unique player identifier.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#player`',
        ),
      ),
      name: v.pipe(
        v.partial(
          v.object({
            familyName: v.pipe(
              v.string(),
              v.description(
                'The family name of this player. In some places, this is known as the last name.',
              ),
            ),
            givenName: v.pipe(
              v.string(),
              v.description(
                'The given name of this player. In some places, this is known as the first name.',
              ),
            ),
          }),
        ),
        v.description('A representation of the individual components of the name.'),
      ),
      originalPlayerId: v.pipe(
        v.string(),
        v.description(
          'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
        ),
      ),
      playerId: v.pipe(v.string(), v.description('The ID of the player.')),
      profileSettings: v.pipe(
        ProfileSettingsSchema,
        v.description(
          "The player's profile settings. Controls whether or not the player's profile is visible to other players.",
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description("The player's title rewarded for their game activities."),
      ),
    }),
  ),
  v.description('A Player resource.'),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const LeaderboardEntrySchema = v.pipe(
  v.partial(
    v.object({
      formattedScore: v.pipe(
        v.string(),
        v.description('The localized string for the numerical value of this score.'),
      ),
      formattedScoreRank: v.pipe(
        v.string(),
        v.description('The localized string for the rank of this score for this leaderboard.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardEntry`.',
        ),
      ),
      player: v.pipe(PlayerSchema, v.description('The player who holds this score.')),
      scoreRank: v.pipe(v.string(), v.description('The rank of this score for this leaderboard.')),
      scoreTag: v.pipe(
        v.string(),
        v.description(
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
        ),
      ),
      scoreValue: v.pipe(v.string(), v.description('The numerical value of this score.')),
      timeSpan: v.pipe(
        v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
        v.description('The time span of this high score.'),
      ),
      writeTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
        ),
      ),
    }),
  ),
  v.description('The Leaderboard Entry resource.'),
)

export type LeaderboardEntry = v.InferOutput<typeof LeaderboardEntrySchema>

export const LeaderboardListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(LeaderboardSchema), v.description('The leaderboards.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token corresponding to the next page of results.'),
      ),
    }),
  ),
  v.description('A list of leaderboard objects.'),
)

export type LeaderboardListResponse = v.InferOutput<typeof LeaderboardListResponseSchema>

export const LeaderboardScoreRankSchema = v.pipe(
  v.partial(
    v.object({
      formattedNumScores: v.pipe(
        v.string(),
        v.description('The number of scores in the leaderboard as a string.'),
      ),
      formattedRank: v.pipe(v.string(), v.description('The rank in the leaderboard as a string.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScoreRank`.',
        ),
      ),
      numScores: v.pipe(v.string(), v.description('The number of scores in the leaderboard.')),
      rank: v.pipe(v.string(), v.description('The rank in the leaderboard.')),
    }),
  ),
  v.description('A score rank in a leaderboard.'),
)

export type LeaderboardScoreRank = v.InferOutput<typeof LeaderboardScoreRankSchema>

export const LeaderboardScoresSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(LeaderboardEntrySchema),
        v.description('The scores in the leaderboard.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScores`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
      numScores: v.pipe(
        v.string(),
        v.description('The total number of scores in the leaderboard.'),
      ),
      playerScore: v.pipe(
        LeaderboardEntrySchema,
        v.description(
          "The score of the requesting player on the leaderboard. The player's score may appear both here and in the list of scores above. If you are viewing a public leaderboard and the player is not sharing their gameplay information publicly, the `scoreRank`and `formattedScoreRank` values will not be present.",
        ),
      ),
      prevPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the previous page of results.'),
      ),
    }),
  ),
  v.description('A ListScores response.'),
)

export type LeaderboardScores = v.InferOutput<typeof LeaderboardScoresSchema>

export const MetagameConfigSchema = v.pipe(
  v.partial(
    v.object({
      currentVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Current version of the metagame configuration data. When this data is updated, the version number will be increased by one.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#metagameConfig`.',
        ),
      ),
      playerLevels: v.pipe(v.array(PlayerLevelSchema), v.description('The list of player levels.')),
    }),
  ),
  v.description('The metagame config resource'),
)

export type MetagameConfig = v.InferOutput<typeof MetagameConfigSchema>

export const PlayerAchievementSchema = v.pipe(
  v.partial(
    v.object({
      achievementState: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED']),
        v.description('The state of the achievement.'),
      ),
      currentSteps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The current steps for an incremental achievement.'),
      ),
      experiencePoints: v.pipe(
        v.string(),
        v.description(
          'Experience points earned for the achievement. This field is absent for achievements that have not yet been unlocked and 0 for achievements that have been unlocked by testers but that are unpublished.',
        ),
      ),
      formattedCurrentStepsString: v.pipe(
        v.string(),
        v.description('The current steps for an incremental achievement as a string.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the achievement.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievement`.',
        ),
      ),
      lastUpdatedTimestamp: v.pipe(
        v.string(),
        v.description("The timestamp of the last modification to this achievement's state."),
      ),
    }),
  ),
  v.description('An achievement object.'),
)

export type PlayerAchievement = v.InferOutput<typeof PlayerAchievementSchema>

export const PlayerAchievementListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(PlayerAchievementSchema), v.description('The achievements.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievementListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token corresponding to the next page of results.'),
      ),
    }),
  ),
  v.description('A list of achievement objects.'),
)

export type PlayerAchievementListResponse = v.InferOutput<
  typeof PlayerAchievementListResponseSchema
>

export const PlayerEventListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(PlayerEventSchema), v.description('The player events.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEventListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
    }),
  ),
  v.description('A ListByPlayer response.'),
)

export type PlayerEventListResponse = v.InferOutput<typeof PlayerEventListResponseSchema>

export const PlayerLeaderboardScoreSchema = v.pipe(
  v.partial(
    v.object({
      friendsRank: v.pipe(
        LeaderboardScoreRankSchema,
        v.description('The rank of the score in the friends collection for this leaderboard.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScore`.',
        ),
      ),
      leaderboard_id: v.pipe(
        v.string(),
        v.description('The ID of the leaderboard this score is in.'),
      ),
      publicRank: v.pipe(
        LeaderboardScoreRankSchema,
        v.description(
          'The public rank of the score in this leaderboard. This object will not be present if the user is not sharing their scores publicly.',
        ),
      ),
      scoreString: v.pipe(v.string(), v.description('The formatted value of this score.')),
      scoreTag: v.pipe(
        v.string(),
        v.description(
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
        ),
      ),
      scoreValue: v.pipe(v.string(), v.description('The numerical value of this score.')),
      socialRank: v.pipe(
        LeaderboardScoreRankSchema,
        v.description('The social rank of the score in this leaderboard.'),
      ),
      timeSpan: v.pipe(
        v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
        v.description('The time span of this score.'),
      ),
      writeTimestamp: v.pipe(
        v.string(),
        v.description(
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
        ),
      ),
    }),
  ),
  v.description('A player leaderboard score object.'),
)

export type PlayerLeaderboardScore = v.InferOutput<typeof PlayerLeaderboardScoreSchema>

export const PlayerLeaderboardScoreListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(PlayerLeaderboardScoreSchema),
        v.description('The leaderboard scores.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScoreListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
      player: v.pipe(
        PlayerSchema,
        v.description('The Player resources for the owner of this score.'),
      ),
    }),
  ),
  v.description('A list of player leaderboard scores.'),
)

export type PlayerLeaderboardScoreListResponse = v.InferOutput<
  typeof PlayerLeaderboardScoreListResponseSchema
>

export const PlayerListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(PlayerSchema), v.description('The players.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token corresponding to the next page of results.'),
      ),
    }),
  ),
  v.description('A third party player list response.'),
)

export type PlayerListResponse = v.InferOutput<typeof PlayerListResponseSchema>

export const PlayerScoreSchema = v.pipe(
  v.partial(
    v.object({
      formattedScore: v.pipe(
        v.string(),
        v.description('The formatted score for this player score.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScore`.',
        ),
      ),
      score: v.pipe(v.string(), v.description('The numerical value for this player score.')),
      scoreTag: v.pipe(
        v.string(),
        v.description(
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
        ),
      ),
      timeSpan: v.pipe(
        v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
        v.description('The time span for this player score.'),
      ),
    }),
  ),
  v.description('A player score.'),
)

export type PlayerScore = v.InferOutput<typeof PlayerScoreSchema>

export const PlayerScoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      beatenScoreTimeSpans: v.pipe(
        v.array(v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'])),
        v.description(
          'The time spans where the submitted score is better than the existing score for that time span.',
        ),
      ),
      formattedScore: v.pipe(
        v.string(),
        v.description('The formatted value of the submitted score.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreResponse`.',
        ),
      ),
      leaderboardId: v.pipe(
        v.string(),
        v.description('The leaderboard ID that this score was submitted to.'),
      ),
      scoreTag: v.pipe(
        v.string(),
        v.description(
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
        ),
      ),
      unbeatenScores: v.pipe(
        v.array(PlayerScoreSchema),
        v.description(
          "The scores in time spans that have not been beaten. As an example, the submitted score may be better than the player's `DAILY` score, but not better than the player's scores for the `WEEKLY` or `ALL_TIME` time spans.",
        ),
      ),
    }),
  ),
  v.description('A list of leaderboard entry resources.'),
)

export type PlayerScoreResponse = v.InferOutput<typeof PlayerScoreResponseSchema>

export const PlayerScoreListResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreListResponse`.',
        ),
      ),
      submittedScores: v.pipe(
        v.array(PlayerScoreResponseSchema),
        v.description('The score submissions statuses.'),
      ),
    }),
  ),
  v.description('A list of score submission statuses.'),
)

export type PlayerScoreListResponse = v.InferOutput<typeof PlayerScoreListResponseSchema>

export const ScoreSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#scoreSubmission`.',
        ),
      ),
      leaderboardId: v.pipe(
        v.string(),
        v.description('The leaderboard this score is being submitted to.'),
      ),
      score: v.pipe(v.string(), v.description('The new score being submitted.')),
      scoreTag: v.pipe(
        v.string(),
        v.description(
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
        ),
      ),
      signature: v.pipe(
        v.string(),
        v.description(
          'Signature Values will contain URI-safe characters as defined by section 2.3 of RFC 3986.',
        ),
      ),
    }),
  ),
  v.description('A request to submit a score to leaderboards.'),
)

export type ScoreSubmission = v.InferOutput<typeof ScoreSubmissionSchema>

export const PlayerScoreSubmissionListSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
        ),
      ),
      scores: v.pipe(v.array(ScoreSubmissionSchema), v.description('The score submissions.')),
    }),
  ),
  v.description('A list of score submission requests.'),
)

export type PlayerScoreSubmissionList = v.InferOutput<typeof PlayerScoreSubmissionListSchema>

export const RevisionCheckResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description(
          'The version of the API this client revision should use when calling API methods.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#revisionCheckResponse`.',
        ),
      ),
      revisionStatus: v.pipe(
        v.picklist(['REVISION_STATUS_UNSPECIFIED', 'OK', 'DEPRECATED', 'INVALID']),
        v.description('The result of the revision check.'),
      ),
    }),
  ),
  v.description('A third party checking a revision response.'),
)

export type RevisionCheckResponse = v.InferOutput<typeof RevisionCheckResponseSchema>

export const ScopedPlayerIdsSchema = v.pipe(
  v.partial(
    v.object({
      developerPlayerKey: v.pipe(
        v.string(),
        v.description(
          'Identifier of the player across all games of the given developer. Every player has the same developer_player_key in all games of one developer. Developer player key changes for the game if the game is transferred to another developer. Note that game_player_id will stay unchanged.',
        ),
      ),
      gamePlayerId: v.pipe(
        v.string(),
        v.description(
          'Game-scoped player identifier. This is the same id that is returned in GetPlayer game_player_id field.',
        ),
      ),
    }),
  ),
  v.description('Scoped player identifiers.'),
)

export type ScopedPlayerIds = v.InferOutput<typeof ScopedPlayerIdsSchema>

export const SnapshotImageSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the image.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotImage`.',
        ),
      ),
      mime_type: v.pipe(v.string(), v.description('The MIME type of the image.')),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL of the image. This URL may be invalidated at any time and should not be cached.',
        ),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the image.'),
      ),
    }),
  ),
  v.description('An image of a snapshot.'),
)

export type SnapshotImage = v.InferOutput<typeof SnapshotImageSchema>

export const SnapshotSchema = v.pipe(
  v.partial(
    v.object({
      coverImage: v.pipe(
        SnapshotImageSchema,
        v.description('The cover image of this snapshot. May be absent if there is no image.'),
      ),
      description: v.pipe(v.string(), v.description('The description of this snapshot.')),
      driveId: v.pipe(
        v.string(),
        v.description(
          'The ID of the file underlying this snapshot in the Drive API. Only present if the snapshot is a view on a Drive file and the file is owned by the caller.',
        ),
      ),
      durationMillis: v.pipe(
        v.string(),
        v.description('The duration associated with this snapshot, in millis.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the snapshot.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshot`.',
        ),
      ),
      lastModifiedMillis: v.pipe(
        v.string(),
        v.description(
          'The timestamp (in millis since Unix epoch) of the last modification to this snapshot.',
        ),
      ),
      progressValue: v.pipe(
        v.string(),
        v.description(
          'The progress value (64-bit integer set by developer) associated with this snapshot.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of this snapshot.')),
      type: v.pipe(
        v.picklist(['SNAPSHOT_TYPE_UNSPECIFIED', 'SAVE_GAME']),
        v.description('The type of this snapshot.'),
      ),
      uniqueName: v.pipe(
        v.string(),
        v.description('The unique name provided when the snapshot was created.'),
      ),
    }),
  ),
  v.description('An snapshot object.'),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const SnapshotListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(SnapshotSchema), v.description('The snapshots.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token corresponding to the next page of results. If there are no more results, the token is omitted.',
        ),
      ),
    }),
  ),
  v.description('A third party list snapshots response.'),
)

export type SnapshotListResponse = v.InferOutput<typeof SnapshotListResponseSchema>

export const StatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      avg_session_length_minutes: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Average session length in minutes of the player. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
        ),
      ),
      churn_probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The probability of the player not returning to play the game in the next day. E.g., 0, 0.1, 0.5, ..., 1.0. Not populated if there is not enough information.',
        ),
      ),
      days_since_last_played: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of days since the player last played this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
        ),
      ),
      high_spender_probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The probability of the player going to spend beyond a threshold amount of money. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#statsResponse`.',
        ),
      ),
      num_purchases: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of in-app purchases made by the player in this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
        ),
      ),
      num_sessions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The approximate number of sessions of the player within the last 28 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
        ),
      ),
      num_sessions_percentile: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The approximation of the sessions percentile of the player within the last 30 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
        ),
      ),
      spend_percentile: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The approximate spend percentile of the player in this game. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
        ),
      ),
      spend_probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The probability of the player going to spend the game in the next seven days. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
        ),
      ),
      total_spend_next_28_days: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The predicted amount of money that the player going to spend in the next 28 days. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
        ),
      ),
    }),
  ),
  v.description('A third party stats resource.'),
)

export type StatsResponse = v.InferOutput<typeof StatsResponseSchema>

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

export const getGamesV1AchievementsHandler = defineHandler({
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AchievementDefinitionsListResponseSchema,
})

export const postGamesV1AchievementsUpdateMultipleHandler = defineHandler({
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
  json: AchievementUpdateMultipleRequestSchema,
  response: AchievementUpdateMultipleResponseSchema,
})

export const postGamesV1AchievementsAchievementIdIncrementHandler = defineHandler({
  param: v.object({ achievementId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    stepsToIncrement: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    requestId: v.optional(v.string()),
  }),
  response: AchievementIncrementResponseSchema,
})

export const postGamesV1AchievementsAchievementIdRevealHandler = defineHandler({
  param: v.object({ achievementId: v.string() }),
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
  response: AchievementRevealResponseSchema,
})

export const postGamesV1AchievementsAchievementIdSetStepsAtLeastHandler = defineHandler({
  param: v.object({ achievementId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    steps: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AchievementSetStepsAtLeastResponseSchema,
})

export const postGamesV1AchievementsAchievementIdUnlockHandler = defineHandler({
  param: v.object({ achievementId: v.string() }),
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
  response: AchievementUnlockResponseSchema,
})

export const postGamesV1ApplicationsGetEndPointHandler = defineHandler({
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
      applicationId: v.string(),
      endPointType: v.picklist([
        'END_POINT_TYPE_UNSPECIFIED',
        'PROFILE_CREATION',
        'PROFILE_SETTINGS',
      ]),
    }),
  ),
  response: EndPointSchema,
})

export const postGamesV1ApplicationsPlayedHandler = defineHandler({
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
})

export const getGamesV1ApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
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
      language: v.string(),
      platformType: v.picklist(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP']),
    }),
  ),
  response: ApplicationSchema,
})

export const getGamesV1ApplicationsApplicationIdVerifyHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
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
  response: ApplicationVerifyResponseSchema,
})

export const getGamesV1EventDefinitionsHandler = defineHandler({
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: EventDefinitionListResponseSchema,
})

export const getGamesV1EventsHandler = defineHandler({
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: PlayerEventListResponseSchema,
})

export const postGamesV1EventsHandler = defineHandler({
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
      language: v.string(),
    }),
  ),
  json: EventRecordRequestSchema,
  response: EventUpdateResponseSchema,
})

export const getGamesV1LeaderboardsHandler = defineHandler({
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: LeaderboardListResponseSchema,
})

export const postGamesV1LeaderboardsScoresHandler = defineHandler({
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
      language: v.string(),
    }),
  ),
  json: PlayerScoreSubmissionListSchema,
  response: PlayerScoreListResponseSchema,
})

export const getGamesV1LeaderboardsLeaderboardIdHandler = defineHandler({
  param: v.object({ leaderboardId: v.string() }),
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
      language: v.string(),
    }),
  ),
  response: LeaderboardSchema,
})

export const postGamesV1LeaderboardsLeaderboardIdScoresHandler = defineHandler({
  param: v.object({ leaderboardId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    score: v.string(),
    language: v.optional(v.string()),
    scoreTag: v.optional(v.string()),
  }),
  response: PlayerScoreResponseSchema,
})

export const getGamesV1LeaderboardsLeaderboardIdScoresCollectionHandler = defineHandler({
  param: v.object({
    leaderboardId: v.string(),
    collection: v.picklist(['SCORE_COLLECTION_UNSPECIFIED', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
  }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    timeSpan: v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
    language: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: LeaderboardScoresSchema,
})

export const getGamesV1LeaderboardsLeaderboardIdWindowCollectionHandler = defineHandler({
  param: v.object({
    leaderboardId: v.string(),
    collection: v.picklist(['SCORE_COLLECTION_UNSPECIFIED', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
  }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    timeSpan: v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
    language: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
    resultsAbove: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    returnTopIfAbsent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: LeaderboardScoresSchema,
})

export const getGamesV1MetagameConfigHandler = defineHandler({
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
  response: MetagameConfigSchema,
})

export const getGamesV1PlayersMeMultipleApplicationPlayerIdsHandler = defineHandler({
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
      applicationIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GetMultipleApplicationPlayerIdsResponseSchema,
})

export const getGamesV1PlayersMePlayersCollectionHandler = defineHandler({
  param: v.object({ collection: v.picklist(['CONNECTED', 'VISIBLE', 'FRIENDS_ALL']) }),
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: PlayerListResponseSchema,
})

export const getGamesV1PlayersMeScopedIdsHandler = defineHandler({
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
  response: ScopedPlayerIdsSchema,
})

export const getGamesV1PlayersPlayerIdHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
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
      language: v.string(),
      playerIdConsistencyToken: v.string(),
    }),
  ),
  response: PlayerSchema,
})

export const getGamesV1PlayersPlayerIdAchievementsHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      state: v.picklist(['ALL', 'HIDDEN', 'REVEALED', 'UNLOCKED']),
    }),
  ),
  response: PlayerAchievementListResponseSchema,
})

export const getGamesV1PlayersPlayerIdCategoriesCollectionHandler = defineHandler({
  param: v.object({
    playerId: v.string(),
    collection: v.picklist(['COLLECTION_UNSPECIFIED', 'ALL']),
  }),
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: CategoryListResponseSchema,
})

export const getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanHandler =
  defineHandler({
    param: v.object({
      playerId: v.string(),
      leaderboardId: v.string(),
      timeSpan: v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL', 'ALL_TIME', 'WEEKLY', 'DAILY']),
    }),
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
        includeRankType: v.picklist([
          'INCLUDE_RANK_TYPE_UNSPECIFIED',
          'ALL',
          'PUBLIC',
          'SOCIAL',
          'FRIENDS',
        ]),
        language: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
      }),
    ),
    response: PlayerLeaderboardScoreListResponseSchema,
  })

export const getGamesV1PlayersPlayerIdSnapshotsHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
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
      language: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SnapshotListResponseSchema,
})

export const getGamesV1RevisionsCheckHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    clientRevision: v.string(),
  }),
  response: RevisionCheckResponseSchema,
})

export const getGamesV1SnapshotsSnapshotIdHandler = defineHandler({
  param: v.object({ snapshotId: v.string() }),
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
      language: v.string(),
    }),
  ),
  response: SnapshotSchema,
})

export const getGamesV1StatsHandler = defineHandler({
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
  response: StatsResponseSchema,
})
