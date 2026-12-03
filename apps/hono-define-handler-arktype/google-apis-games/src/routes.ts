import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AchievementDefinitionSchema = type({
  'achievementType?': type("'ACHIEVEMENT_TYPE_UNSPECIFIED' | 'STANDARD' | 'INCREMENTAL'").describe(
    'The type of the achievement.',
  ),
  'description?': type('string').describe('The description of the achievement.'),
  'experiencePoints?': type('string').describe(
    'Experience points which will be earned when unlocking this achievement.',
  ),
  'formattedTotalSteps?': type('string').describe(
    'The total steps for an incremental achievement as a string.',
  ),
  'id?': type('string').describe('The ID of the achievement.'),
  'initialState?': type(
    "'INITIAL_ACHIEVEMENT_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'",
  ).describe('The initial state of the achievement.'),
  'isRevealedIconUrlDefault?': type('boolean').describe(
    'Indicates whether the revealed icon image being returned is a default image, or is provided by the game.',
  ),
  'isUnlockedIconUrlDefault?': type('boolean').describe(
    'Indicates whether the unlocked icon image being returned is a default image, or is game-provided.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinition`.',
  ),
  'name?': type('string').describe('The name of the achievement.'),
  'revealedIconUrl?': type('string').describe('The image URL for the revealed achievement icon.'),
  'totalSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total steps for an incremental achievement.',
  ),
  'unlockedIconUrl?': type('string').describe('The image URL for the unlocked achievement icon.'),
}).describe('An achievement definition object.')

export type AchievementDefinition = typeof AchievementDefinitionSchema.infer

export const AchievementDefinitionsListResponseSchema = type({
  'items?': type(AchievementDefinitionSchema).array().describe('The achievement definitions.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinitionsListResponse`.',
  ),
  'nextPageToken?': type('string').describe('Token corresponding to the next page of results.'),
}).describe('A list of achievement definition objects.')

export type AchievementDefinitionsListResponse =
  typeof AchievementDefinitionsListResponseSchema.infer

export const AchievementIncrementResponseSchema = type({
  'currentSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current steps recorded for this incremental achievement.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementIncrementResponse`.',
  ),
  'newlyUnlocked?': type('boolean').describe(
    'Whether the current steps for the achievement has reached the number of steps required to unlock.',
  ),
}).describe('An achievement increment response')

export type AchievementIncrementResponse = typeof AchievementIncrementResponseSchema.infer

export const AchievementRevealResponseSchema = type({
  'currentState?': type(
    "'REVEAL_ACHIEVEMENT_STATE_UNSPECIFIED' | 'REVEALED' | 'UNLOCKED'",
  ).describe(
    'The current state of the achievement for which a reveal was attempted. This might be `UNLOCKED` if the achievement was already unlocked.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementRevealResponse`.',
  ),
}).describe('An achievement reveal response')

export type AchievementRevealResponse = typeof AchievementRevealResponseSchema.infer

export const AchievementSetStepsAtLeastResponseSchema = type({
  'currentSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current steps recorded for this incremental achievement.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementSetStepsAtLeastResponse`.',
  ),
  'newlyUnlocked?': type('boolean').describe(
    'Whether the current steps for the achievement has reached the number of steps required to unlock.',
  ),
}).describe('An achievement set steps at least response.')

export type AchievementSetStepsAtLeastResponse =
  typeof AchievementSetStepsAtLeastResponseSchema.infer

export const AchievementUnlockResponseSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUnlockResponse`.',
  ),
  'newlyUnlocked?': type('boolean').describe(
    'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
  ),
}).describe('An achievement unlock response')

export type AchievementUnlockResponse = typeof AchievementUnlockResponseSchema.infer

export const GamesAchievementIncrementSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementIncrement`.',
  ),
  'requestId?': type('string').describe(
    'The requestId associated with an increment to an achievement.',
  ),
  'steps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of steps to be incremented.',
  ),
}).describe('The payload to request to increment an achievement.')

export type GamesAchievementIncrement = typeof GamesAchievementIncrementSchema.infer

export const GamesAchievementSetStepsAtLeastSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementSetStepsAtLeast`.',
  ),
  'steps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of steps for the achievement to be set to.',
  ),
}).describe('The payload to request to increment an achievement.')

export type GamesAchievementSetStepsAtLeast = typeof GamesAchievementSetStepsAtLeastSchema.infer

export const AchievementUpdateRequestSchema = type({
  'achievementId?': type('string').describe('The achievement this update is being applied to.'),
  'incrementPayload?': GamesAchievementIncrementSchema.describe(
    'The payload if an update of type `INCREMENT` was requested for the achievement.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateRequest`.',
  ),
  'setStepsAtLeastPayload?': GamesAchievementSetStepsAtLeastSchema.describe(
    'The payload if an update of type `SET_STEPS_AT_LEAST` was requested for the achievement.',
  ),
  'updateType?': type(
    "'ACHIEVEMENT_UPDATE_TYPE_UNSPECIFIED' | 'REVEAL' | 'UNLOCK' | 'INCREMENT' | 'SET_STEPS_AT_LEAST'",
  ).describe('The type of update being applied.'),
}).describe('A request to update an achievement.')

export type AchievementUpdateRequest = typeof AchievementUpdateRequestSchema.infer

export const AchievementUpdateMultipleRequestSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
  ),
  'updates?': type(AchievementUpdateRequestSchema)
    .array()
    .describe('The individual achievement update requests.'),
}).describe('A list of achievement update requests.')

export type AchievementUpdateMultipleRequest = typeof AchievementUpdateMultipleRequestSchema.infer

export const AchievementUpdateResponseSchema = type({
  'achievementId?': type('string').describe('The achievement this update is was applied to.'),
  'currentState?': type(
    "'UPDATED_ACHIEVEMENT_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'",
  ).describe('The current state of the achievement.'),
  'currentSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current steps recorded for this achievement if it is incremental.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateResponse`.',
  ),
  'newlyUnlocked?': type('boolean').describe(
    'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
  ),
  'updateOccurred?': type('boolean').describe(
    'Whether the requested updates actually affected the achievement.',
  ),
}).describe('An updated achievement.')

export type AchievementUpdateResponse = typeof AchievementUpdateResponseSchema.infer

export const AchievementUpdateMultipleResponseSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleResponse`.',
  ),
  'updatedAchievements?': type(AchievementUpdateResponseSchema)
    .array()
    .describe('The updated state of the achievements.'),
}).describe('Response message for UpdateMultipleAchievements rpc.')

export type AchievementUpdateMultipleResponse = typeof AchievementUpdateMultipleResponseSchema.infer

export const ImageAssetSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the asset.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#imageAsset`.',
  ),
  'name?': type('string').describe('The name of the asset.'),
  'url?': type('string').describe('The URL of the asset.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the asset.',
  ),
}).describe('An image asset object.')

export type ImageAsset = typeof ImageAssetSchema.infer

export const ApplicationCategorySchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationCategory`.',
  ),
  'primary?': type('string').describe('The primary category.'),
  'secondary?': type('string').describe('The secondary category.'),
}).describe('An application category object.')

export type ApplicationCategory = typeof ApplicationCategorySchema.infer

export const InstanceAndroidDetailsSchema = type({
  'enablePiracyCheck?': type('boolean').describe(
    'Flag indicating whether the anti-piracy check is enabled.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceAndroidDetails`.',
  ),
  'packageName?': type('string').describe('Android package name which maps to Google Play URL.'),
  'preferred?': type('boolean').describe(
    'Indicates that this instance is the default for new installations.',
  ),
}).describe('The Android instance details resource.')

export type InstanceAndroidDetails = typeof InstanceAndroidDetailsSchema.infer

export const InstanceIosDetailsSchema = type({
  'bundleIdentifier?': type('string').describe('Bundle identifier.'),
  'itunesAppId?': type('string').describe('iTunes App ID.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceIosDetails`.',
  ),
  'preferredForIpad?': type('boolean').describe(
    'Indicates that this instance is the default for new installations on iPad devices.',
  ),
  'preferredForIphone?': type('boolean').describe(
    'Indicates that this instance is the default for new installations on iPhone devices.',
  ),
  'supportIpad?': type('boolean').describe('Flag to indicate if this instance supports iPad.'),
  'supportIphone?': type('boolean').describe('Flag to indicate if this instance supports iPhone.'),
}).describe('The iOS details resource.')

export type InstanceIosDetails = typeof InstanceIosDetailsSchema.infer

export const InstanceWebDetailsSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceWebDetails`.',
  ),
  'launchUrl?': type('string').describe('Launch URL for the game.'),
  'preferred?': type('boolean').describe(
    'Indicates that this instance is the default for new installations.',
  ),
}).describe('The Web details resource.')

export type InstanceWebDetails = typeof InstanceWebDetailsSchema.infer

export const InstanceSchema = type({
  'acquisitionUri?': type('string').describe(
    'URI which shows where a user can acquire this instance.',
  ),
  'androidInstance?': InstanceAndroidDetailsSchema.describe(
    'Platform dependent details for Android.',
  ),
  'iosInstance?': InstanceIosDetailsSchema.describe('Platform dependent details for iOS.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#instance`.',
  ),
  'name?': type('string').describe('Localized display name.'),
  'platformType?': type("'PLATFORM_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'WEB_APP'").describe(
    'The platform type.',
  ),
  'realtimePlay?': type('boolean').describe(
    'Flag to show if this game instance supports realtime play.',
  ),
  'turnBasedPlay?': type('boolean').describe(
    'Flag to show if this game instance supports turn based play.',
  ),
  'webInstance?': InstanceWebDetailsSchema.describe('Platform dependent details for Web.'),
}).describe('The Instance resource.')

export type Instance = typeof InstanceSchema.infer

export const ApplicationSchema = type({
  'achievement_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of achievements visible to the currently authenticated player.'),
  'assets?': type(ImageAssetSchema).array().describe('The assets of the application.'),
  'author?': type('string').describe('The author of the application.'),
  'category?': ApplicationCategorySchema.describe('The category of the application.'),
  'description?': type('string').describe('The description of the application.'),
  'enabledFeatures?': type("'APPLICATION_FEATURE_UNSPECIFIED' | 'SNAPSHOTS'")
    .array()
    .describe('A list of features that have been enabled for the application.'),
  'id?': type('string').describe('The ID of the application.'),
  'instances?': type(InstanceSchema).array().describe('The instances of the application.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#application`.',
  ),
  'lastUpdatedTimestamp?': type('string').describe(
    'The last updated timestamp of the application.',
  ),
  'leaderboard_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of leaderboards visible to the currently authenticated player.'),
  'name?': type('string').describe('The name of the application.'),
  'themeColor?': type('string').describe(
    'A hint to the client UI for what color to use as an app-themed color. The color is given as an RGB triplet (e.g. "E0E0E0").',
  ),
}).describe('The Application resource.')

export type Application = typeof ApplicationSchema.infer

export const ApplicationPlayerIdSchema = type({
  'applicationId?': type('string').describe('The application that this player identifier is for.'),
  'playerId?': type('string').describe('The player identifier for the application.'),
}).describe('Primary scoped player identifier for an application.')

export type ApplicationPlayerId = typeof ApplicationPlayerIdSchema.infer

export const ApplicationVerifyResponseSchema = type({
  'alternate_player_id?': type('string').describe(
    'An alternate ID that was once used for the player that was issued the auth token used in this request. (This field is not normally populated.)',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationVerifyResponse`.',
  ),
  'player_id?': type('string').describe(
    'The ID of the player that was issued the auth token used in this request.',
  ),
}).describe('A third party application verification response resource.')

export type ApplicationVerifyResponse = typeof ApplicationVerifyResponseSchema.infer

export const CategorySchema = type({
  'category?': type('string').describe('The category name.'),
  'experiencePoints?': type('string').describe('Experience points earned in this category.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#category`.',
  ),
}).describe('Data related to individual game categories.')

export type Category = typeof CategorySchema.infer

export const CategoryListResponseSchema = type({
  'items?': type(CategorySchema).array().describe('The list of categories with usage data.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#categoryListResponse`.',
  ),
  'nextPageToken?': type('string').describe('Token corresponding to the next page of results.'),
}).describe('A third party list metagame categories response.')

export type CategoryListResponse = typeof CategoryListResponseSchema.infer

export const EndPointSchema = type({
  'url?': type('string').describe(
    'A URL suitable for loading in a web browser for the requested endpoint.',
  ),
}).describe('Container for a URL end point of the requested type.')

export type EndPoint = typeof EndPointSchema.infer

export const EventPeriodRangeSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodRange`.',
  ),
  'periodEndMillis?': type('string').describe(
    'The time when this update period ends, in millis, since 1970 UTC (Unix Epoch).',
  ),
  'periodStartMillis?': type('string').describe(
    'The time when this update period begins, in millis, since 1970 UTC (Unix Epoch).',
  ),
}).describe('An event period time range.')

export type EventPeriodRange = typeof EventPeriodRangeSchema.infer

export const EventBatchRecordFailureSchema = type({
  'failureCause?': type(
    "'EVENT_FAILURE_CAUSE_UNSPECIFIED' | 'TOO_LARGE' | 'TIME_PERIOD_EXPIRED' | 'TIME_PERIOD_SHORT' | 'TIME_PERIOD_LONG' | 'ALREADY_UPDATED' | 'RECORD_RATE_HIGH'",
  ).describe('The cause for the update failure.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventBatchRecordFailure`.',
  ),
  'range?': EventPeriodRangeSchema.describe(
    'The time range which was rejected; empty for a request-wide failure.',
  ),
}).describe('A batch update failure resource.')

export type EventBatchRecordFailure = typeof EventBatchRecordFailureSchema.infer

export const EventChildSchema = type({
  'childId?': type('string').describe('The ID of the child event.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventChild`.',
  ),
}).describe('An event child relationship resource.')

export type EventChild = typeof EventChildSchema.infer

export const EventDefinitionSchema = type({
  'childEvents?': type(EventChildSchema)
    .array()
    .describe('A list of events that are a child of this event.'),
  'description?': type('string').describe('Description of what this event represents.'),
  'displayName?': type('string').describe('The name to display for the event.'),
  'id?': type('string').describe('The ID of the event.'),
  'imageUrl?': type('string').describe('The base URL for the image that represents the event.'),
  'isDefaultImageUrl?': type('boolean').describe(
    'Indicates whether the icon image being returned is a default image, or is game-provided.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinition`.',
  ),
  'visibility?': type("'EVENT_VISIBILITY_UNSPECIFIED' | 'REVEALED' | 'HIDDEN'").describe(
    'The visibility of event being tracked in this definition.',
  ),
}).describe('An event definition resource.')

export type EventDefinition = typeof EventDefinitionSchema.infer

export const EventDefinitionListResponseSchema = type({
  'items?': type(EventDefinitionSchema).array().describe('The event definitions.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinitionListResponse`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
}).describe('A ListDefinitions response.')

export type EventDefinitionListResponse = typeof EventDefinitionListResponseSchema.infer

export const EventUpdateRequestSchema = type({
  'definitionId?': type('string').describe('The ID of the event being modified in this update.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateRequest`.',
  ),
  'updateCount?': type('string').describe(
    'The number of times this event occurred in this time period.',
  ),
}).describe('An event period update resource.')

export type EventUpdateRequest = typeof EventUpdateRequestSchema.infer

export const EventPeriodUpdateSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodUpdate`.',
  ),
  'timePeriod?': EventPeriodRangeSchema.describe('The time period being covered by this update.'),
  'updates?': type(EventUpdateRequestSchema)
    .array()
    .describe('The updates being made for this time period.'),
}).describe('An event period update resource.')

export type EventPeriodUpdate = typeof EventPeriodUpdateSchema.infer

export const EventRecordFailureSchema = type({
  'eventId?': type('string').describe('The ID of the event that was not updated.'),
  'failureCause?': type(
    "'EVENT_UPDATE_FAILURE_CAUSE_UNSPECIFIED' | 'NOT_FOUND' | 'INVALID_UPDATE_VALUE'",
  ).describe('The cause for the update failure.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordFailure`.',
  ),
}).describe('An event update failure resource.')

export type EventRecordFailure = typeof EventRecordFailureSchema.infer

export const EventRecordRequestSchema = type({
  'currentTimeMillis?': type('string').describe(
    'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
  ),
  'requestId?': type('string').describe(
    'The request ID used to identify this attempt to record events.',
  ),
  'timePeriods?': type(EventPeriodUpdateSchema)
    .array()
    .describe('A list of the time period updates being made in this request.'),
}).describe('An event period update resource.')

export type EventRecordRequest = typeof EventRecordRequestSchema.infer

export const PlayerEventSchema = type({
  'definitionId?': type('string').describe('The ID of the event definition.'),
  'formattedNumEvents?': type('string').describe(
    'The current number of times this event has occurred, as a string. The formatting of this string depends on the configuration of your event in the Play Games Developer Console.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEvent`.',
  ),
  'numEvents?': type('string').describe('The current number of times this event has occurred.'),
  'playerId?': type('string').describe('The ID of the player.'),
}).describe('An event status resource.')

export type PlayerEvent = typeof PlayerEventSchema.infer

export const EventUpdateResponseSchema = type({
  'batchFailures?': type(EventBatchRecordFailureSchema)
    .array()
    .describe('Any batch-wide failures which occurred applying updates.'),
  'eventFailures?': type(EventRecordFailureSchema)
    .array()
    .describe('Any failures updating a particular event.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateResponse`.',
  ),
  'playerEvents?': type(PlayerEventSchema)
    .array()
    .describe('The current status of any updated events'),
}).describe('An event period update resource.')

export type EventUpdateResponse = typeof EventUpdateResponseSchema.infer

export const GetMultipleApplicationPlayerIdsResponseSchema = type({
  'playerIds?': type(ApplicationPlayerIdSchema)
    .array()
    .describe(
      'Output only. The requested applications along with the scoped ids for tha player, if that player has an id for the application. If not, the application is not included in the response.',
    ),
}).describe('Response message for GetMultipleApplicationPlayerIds rpc.')

export type GetMultipleApplicationPlayerIdsResponse =
  typeof GetMultipleApplicationPlayerIdsResponseSchema.infer

export const LeaderboardSchema = type({
  'iconUrl?': type('string').describe('The icon for the leaderboard.'),
  'id?': type('string').describe('The leaderboard ID.'),
  'isIconUrlDefault?': type('boolean').describe(
    'Indicates whether the icon image being returned is a default image, or is game-provided.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboard`.',
  ),
  'name?': type('string').describe('The name of the leaderboard.'),
  'order?': type("'SCORE_ORDER_UNSPECIFIED' | 'LARGER_IS_BETTER' | 'SMALLER_IS_BETTER'").describe(
    'How scores are ordered.',
  ),
}).describe('The Leaderboard resource.')

export type Leaderboard = typeof LeaderboardSchema.infer

export const PlayerLevelSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLevel`.',
  ),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level for the user.',
  ),
  'maxExperiencePoints?': type('string').describe('The maximum experience points for this level.'),
  'minExperiencePoints?': type('string').describe('The minimum experience points for this level.'),
}).describe("1P/3P metadata about a user's level.")

export type PlayerLevel = typeof PlayerLevelSchema.infer

export const PlayerExperienceInfoSchema = type({
  'currentExperiencePoints?': type('string').describe(
    'The current number of experience points for the player.',
  ),
  'currentLevel?': PlayerLevelSchema.describe('The current level of the player.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerExperienceInfo`.',
  ),
  'lastLevelUpTimestampMillis?': type('string').describe(
    'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
  ),
  'nextLevel?': PlayerLevelSchema.describe(
    'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
  ),
}).describe("1P/3P metadata about the player's experience.")

export type PlayerExperienceInfo = typeof PlayerExperienceInfoSchema.infer

export const ProfileSettingsSchema = type({
  'friendsListVisibility?':
    "'FRIENDS_LIST_VISIBILITY_UNSPECIFIED' | 'VISIBLE' | 'REQUEST_REQUIRED' | 'UNAVAILABLE'",
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#profileSettings`.',
  ),
  'profileVisible?': type('boolean').describe(
    "Whether the player's profile is visible to the currently signed in player.",
  ),
}).describe('Profile settings')

export type ProfileSettings = typeof ProfileSettingsSchema.infer

export const PlayerSchema = type({
  'avatarImageUrl?': type('string').describe(
    'The base URL for the image that represents the player.',
  ),
  'bannerUrlLandscape?': type('string').describe(
    'The url to the landscape mode player banner image.',
  ),
  'bannerUrlPortrait?': type('string').describe(
    'The url to the portrait mode player banner image.',
  ),
  'displayName?': type('string').describe('The name to display for the player.'),
  'experienceInfo?': PlayerExperienceInfoSchema.describe(
    'An object to represent Play Game experience information for the player.',
  ),
  'friendStatus?': type("'FRIEND_STATUS_UNSPECIFIED' | 'NO_RELATIONSHIP' | 'FRIEND'").describe(
    'The friend status of the given player, relative to the requester. This is unset if the player is not sharing their friends list with the game.',
  ),
  'gamePlayerId?': type('string').describe('Per-application unique player identifier.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#player`',
  ),
  'name?': type({
    'familyName?': type('string').describe(
      'The family name of this player. In some places, this is known as the last name.',
    ),
    'givenName?': type('string').describe(
      'The given name of this player. In some places, this is known as the first name.',
    ),
  }).describe('A representation of the individual components of the name.'),
  'originalPlayerId?': type('string').describe(
    'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
  ),
  'playerId?': type('string').describe('The ID of the player.'),
  'profileSettings?': ProfileSettingsSchema.describe(
    "The player's profile settings. Controls whether or not the player's profile is visible to other players.",
  ),
  'title?': type('string').describe("The player's title rewarded for their game activities."),
}).describe('A Player resource.')

export type Player = typeof PlayerSchema.infer

export const LeaderboardEntrySchema = type({
  'formattedScore?': type('string').describe(
    'The localized string for the numerical value of this score.',
  ),
  'formattedScoreRank?': type('string').describe(
    'The localized string for the rank of this score for this leaderboard.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardEntry`.',
  ),
  'player?': PlayerSchema.describe('The player who holds this score.'),
  'scoreRank?': type('string').describe('The rank of this score for this leaderboard.'),
  'scoreTag?': type('string').describe(
    'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
  ),
  'scoreValue?': type('string').describe('The numerical value of this score.'),
  'timeSpan?': type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'").describe(
    'The time span of this high score.',
  ),
  'writeTimestampMillis?': type('string').describe(
    'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
  ),
}).describe('The Leaderboard Entry resource.')

export type LeaderboardEntry = typeof LeaderboardEntrySchema.infer

export const LeaderboardListResponseSchema = type({
  'items?': type(LeaderboardSchema).array().describe('The leaderboards.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardListResponse`.',
  ),
  'nextPageToken?': type('string').describe('Token corresponding to the next page of results.'),
}).describe('A list of leaderboard objects.')

export type LeaderboardListResponse = typeof LeaderboardListResponseSchema.infer

export const LeaderboardScoreRankSchema = type({
  'formattedNumScores?': type('string').describe(
    'The number of scores in the leaderboard as a string.',
  ),
  'formattedRank?': type('string').describe('The rank in the leaderboard as a string.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScoreRank`.',
  ),
  'numScores?': type('string').describe('The number of scores in the leaderboard.'),
  'rank?': type('string').describe('The rank in the leaderboard.'),
}).describe('A score rank in a leaderboard.')

export type LeaderboardScoreRank = typeof LeaderboardScoreRankSchema.infer

export const LeaderboardScoresSchema = type({
  'items?': type(LeaderboardEntrySchema).array().describe('The scores in the leaderboard.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScores`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
  'numScores?': type('string').describe('The total number of scores in the leaderboard.'),
  'playerScore?': LeaderboardEntrySchema.describe(
    "The score of the requesting player on the leaderboard. The player's score may appear both here and in the list of scores above. If you are viewing a public leaderboard and the player is not sharing their gameplay information publicly, the `scoreRank`and `formattedScoreRank` values will not be present.",
  ),
  'prevPageToken?': type('string').describe(
    'The pagination token for the previous page of results.',
  ),
}).describe('A ListScores response.')

export type LeaderboardScores = typeof LeaderboardScoresSchema.infer

export const MetagameConfigSchema = type({
  'currentVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current version of the metagame configuration data. When this data is updated, the version number will be increased by one.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#metagameConfig`.',
  ),
  'playerLevels?': type(PlayerLevelSchema).array().describe('The list of player levels.'),
}).describe('The metagame config resource')

export type MetagameConfig = typeof MetagameConfigSchema.infer

export const PlayerAchievementSchema = type({
  'achievementState?': type("'STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'").describe(
    'The state of the achievement.',
  ),
  'currentSteps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current steps for an incremental achievement.',
  ),
  'experiencePoints?': type('string').describe(
    'Experience points earned for the achievement. This field is absent for achievements that have not yet been unlocked and 0 for achievements that have been unlocked by testers but that are unpublished.',
  ),
  'formattedCurrentStepsString?': type('string').describe(
    'The current steps for an incremental achievement as a string.',
  ),
  'id?': type('string').describe('The ID of the achievement.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievement`.',
  ),
  'lastUpdatedTimestamp?': type('string').describe(
    "The timestamp of the last modification to this achievement's state.",
  ),
}).describe('An achievement object.')

export type PlayerAchievement = typeof PlayerAchievementSchema.infer

export const PlayerAchievementListResponseSchema = type({
  'items?': type(PlayerAchievementSchema).array().describe('The achievements.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievementListResponse`.',
  ),
  'nextPageToken?': type('string').describe('Token corresponding to the next page of results.'),
}).describe('A list of achievement objects.')

export type PlayerAchievementListResponse = typeof PlayerAchievementListResponseSchema.infer

export const PlayerEventListResponseSchema = type({
  'items?': type(PlayerEventSchema).array().describe('The player events.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEventListResponse`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
}).describe('A ListByPlayer response.')

export type PlayerEventListResponse = typeof PlayerEventListResponseSchema.infer

export const PlayerLeaderboardScoreSchema = type({
  'friendsRank?': LeaderboardScoreRankSchema.describe(
    'The rank of the score in the friends collection for this leaderboard.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScore`.',
  ),
  'leaderboard_id?': type('string').describe('The ID of the leaderboard this score is in.'),
  'publicRank?': LeaderboardScoreRankSchema.describe(
    'The public rank of the score in this leaderboard. This object will not be present if the user is not sharing their scores publicly.',
  ),
  'scoreString?': type('string').describe('The formatted value of this score.'),
  'scoreTag?': type('string').describe(
    'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
  ),
  'scoreValue?': type('string').describe('The numerical value of this score.'),
  'socialRank?': LeaderboardScoreRankSchema.describe(
    'The social rank of the score in this leaderboard.',
  ),
  'timeSpan?': type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'").describe(
    'The time span of this score.',
  ),
  'writeTimestamp?': type('string').describe(
    'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
  ),
}).describe('A player leaderboard score object.')

export type PlayerLeaderboardScore = typeof PlayerLeaderboardScoreSchema.infer

export const PlayerLeaderboardScoreListResponseSchema = type({
  'items?': type(PlayerLeaderboardScoreSchema).array().describe('The leaderboard scores.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScoreListResponse`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
  'player?': PlayerSchema.describe('The Player resources for the owner of this score.'),
}).describe('A list of player leaderboard scores.')

export type PlayerLeaderboardScoreListResponse =
  typeof PlayerLeaderboardScoreListResponseSchema.infer

export const PlayerListResponseSchema = type({
  'items?': type(PlayerSchema).array().describe('The players.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerListResponse`.',
  ),
  'nextPageToken?': type('string').describe('Token corresponding to the next page of results.'),
}).describe('A third party player list response.')

export type PlayerListResponse = typeof PlayerListResponseSchema.infer

export const PlayerScoreSchema = type({
  'formattedScore?': type('string').describe('The formatted score for this player score.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScore`.',
  ),
  'score?': type('string').describe('The numerical value for this player score.'),
  'scoreTag?': type('string').describe(
    'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
  ),
  'timeSpan?': type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'").describe(
    'The time span for this player score.',
  ),
}).describe('A player score.')

export type PlayerScore = typeof PlayerScoreSchema.infer

export const PlayerScoreResponseSchema = type({
  'beatenScoreTimeSpans?': type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'")
    .array()
    .describe(
      'The time spans where the submitted score is better than the existing score for that time span.',
    ),
  'formattedScore?': type('string').describe('The formatted value of the submitted score.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreResponse`.',
  ),
  'leaderboardId?': type('string').describe('The leaderboard ID that this score was submitted to.'),
  'scoreTag?': type('string').describe(
    'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
  ),
  'unbeatenScores?': type(PlayerScoreSchema)
    .array()
    .describe(
      "The scores in time spans that have not been beaten. As an example, the submitted score may be better than the player's `DAILY` score, but not better than the player's scores for the `WEEKLY` or `ALL_TIME` time spans.",
    ),
}).describe('A list of leaderboard entry resources.')

export type PlayerScoreResponse = typeof PlayerScoreResponseSchema.infer

export const PlayerScoreListResponseSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreListResponse`.',
  ),
  'submittedScores?': type(PlayerScoreResponseSchema)
    .array()
    .describe('The score submissions statuses.'),
}).describe('A list of score submission statuses.')

export type PlayerScoreListResponse = typeof PlayerScoreListResponseSchema.infer

export const ScoreSubmissionSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#scoreSubmission`.',
  ),
  'leaderboardId?': type('string').describe('The leaderboard this score is being submitted to.'),
  'score?': type('string').describe('The new score being submitted.'),
  'scoreTag?': type('string').describe(
    'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
  ),
  'signature?': type('string').describe(
    'Signature Values will contain URI-safe characters as defined by section 2.3 of RFC 3986.',
  ),
}).describe('A request to submit a score to leaderboards.')

export type ScoreSubmission = typeof ScoreSubmissionSchema.infer

export const PlayerScoreSubmissionListSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
  ),
  'scores?': type(ScoreSubmissionSchema).array().describe('The score submissions.'),
}).describe('A list of score submission requests.')

export type PlayerScoreSubmissionList = typeof PlayerScoreSubmissionListSchema.infer

export const RevisionCheckResponseSchema = type({
  'apiVersion?': type('string').describe(
    'The version of the API this client revision should use when calling API methods.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#revisionCheckResponse`.',
  ),
  'revisionStatus?': type(
    "'REVISION_STATUS_UNSPECIFIED' | 'OK' | 'DEPRECATED' | 'INVALID'",
  ).describe('The result of the revision check.'),
}).describe('A third party checking a revision response.')

export type RevisionCheckResponse = typeof RevisionCheckResponseSchema.infer

export const ScopedPlayerIdsSchema = type({
  'developerPlayerKey?': type('string').describe(
    'Identifier of the player across all games of the given developer. Every player has the same developer_player_key in all games of one developer. Developer player key changes for the game if the game is transferred to another developer. Note that game_player_id will stay unchanged.',
  ),
  'gamePlayerId?': type('string').describe(
    'Game-scoped player identifier. This is the same id that is returned in GetPlayer game_player_id field.',
  ),
}).describe('Scoped player identifiers.')

export type ScopedPlayerIds = typeof ScopedPlayerIdsSchema.infer

export const SnapshotImageSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the image.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotImage`.',
  ),
  'mime_type?': type('string').describe('The MIME type of the image.'),
  'url?': type('string').describe(
    'The URL of the image. This URL may be invalidated at any time and should not be cached.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the image.',
  ),
}).describe('An image of a snapshot.')

export type SnapshotImage = typeof SnapshotImageSchema.infer

export const SnapshotSchema = type({
  'coverImage?': SnapshotImageSchema.describe(
    'The cover image of this snapshot. May be absent if there is no image.',
  ),
  'description?': type('string').describe('The description of this snapshot.'),
  'driveId?': type('string').describe(
    'The ID of the file underlying this snapshot in the Drive API. Only present if the snapshot is a view on a Drive file and the file is owned by the caller.',
  ),
  'durationMillis?': type('string').describe(
    'The duration associated with this snapshot, in millis.',
  ),
  'id?': type('string').describe('The ID of the snapshot.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshot`.',
  ),
  'lastModifiedMillis?': type('string').describe(
    'The timestamp (in millis since Unix epoch) of the last modification to this snapshot.',
  ),
  'progressValue?': type('string').describe(
    'The progress value (64-bit integer set by developer) associated with this snapshot.',
  ),
  'title?': type('string').describe('The title of this snapshot.'),
  'type?': type("'SNAPSHOT_TYPE_UNSPECIFIED' | 'SAVE_GAME'").describe('The type of this snapshot.'),
  'uniqueName?': type('string').describe('The unique name provided when the snapshot was created.'),
}).describe('An snapshot object.')

export type Snapshot = typeof SnapshotSchema.infer

export const SnapshotListResponseSchema = type({
  'items?': type(SnapshotSchema).array().describe('The snapshots.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotListResponse`.',
  ),
  'nextPageToken?': type('string').describe(
    'Token corresponding to the next page of results. If there are no more results, the token is omitted.',
  ),
}).describe('A third party list snapshots response.')

export type SnapshotListResponse = typeof SnapshotListResponseSchema.infer

export const StatsResponseSchema = type({
  'avg_session_length_minutes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Average session length in minutes of the player. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
    ),
  'churn_probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The probability of the player not returning to play the game in the next day. E.g., 0, 0.1, 0.5, ..., 1.0. Not populated if there is not enough information.',
    ),
  'days_since_last_played?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of days since the player last played this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
  ),
  'high_spender_probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The probability of the player going to spend beyond a threshold amount of money. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
    ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `games#statsResponse`.',
  ),
  'num_purchases?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of in-app purchases made by the player in this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
  ),
  'num_sessions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The approximate number of sessions of the player within the last 28 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
  ),
  'num_sessions_percentile?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The approximation of the sessions percentile of the player within the last 30 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
    ),
  'spend_percentile?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The approximate spend percentile of the player in this game. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
    ),
  'spend_probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The probability of the player going to spend the game in the next seven days. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
    ),
  'total_spend_next_28_days?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The predicted amount of money that the player going to spend in the next 28 days. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
    ),
}).describe('A third party stats resource.')

export type StatsResponse = typeof StatsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AchievementDefinitionsListResponseSchema['~standard'] },
})

export const postGamesV1AchievementsUpdateMultipleHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AchievementUpdateMultipleRequestSchema['~standard'] },
  response: { '~standard': AchievementUpdateMultipleResponseSchema['~standard'] },
})

export const postGamesV1AchievementsAchievementIdIncrementHandler = defineHandler({
  param: { '~standard': type({ achievementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      stepsToIncrement: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': AchievementIncrementResponseSchema['~standard'] },
})

export const postGamesV1AchievementsAchievementIdRevealHandler = defineHandler({
  param: { '~standard': type({ achievementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AchievementRevealResponseSchema['~standard'] },
})

export const postGamesV1AchievementsAchievementIdSetStepsAtLeastHandler = defineHandler({
  param: { '~standard': type({ achievementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      steps: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AchievementSetStepsAtLeastResponseSchema['~standard'] },
})

export const postGamesV1AchievementsAchievementIdUnlockHandler = defineHandler({
  param: { '~standard': type({ achievementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AchievementUnlockResponseSchema['~standard'] },
})

export const postGamesV1ApplicationsGetEndPointHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'applicationId?': 'string',
      'endPointType?': "'END_POINT_TYPE_UNSPECIFIED' | 'PROFILE_CREATION' | 'PROFILE_SETTINGS'",
    })['~standard'],
  },
  response: { '~standard': EndPointSchema['~standard'] },
})

export const postGamesV1ApplicationsPlayedHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getGamesV1ApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'platformType?': "'PLATFORM_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'WEB_APP'",
    })['~standard'],
  },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const getGamesV1ApplicationsApplicationIdVerifyHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApplicationVerifyResponseSchema['~standard'] },
})

export const getGamesV1EventDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventDefinitionListResponseSchema['~standard'] },
})

export const getGamesV1EventsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlayerEventListResponseSchema['~standard'] },
})

export const postGamesV1EventsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventRecordRequestSchema['~standard'] },
  response: { '~standard': EventUpdateResponseSchema['~standard'] },
})

export const getGamesV1LeaderboardsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LeaderboardListResponseSchema['~standard'] },
})

export const postGamesV1LeaderboardsScoresHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
    })['~standard'],
  },
  json: { '~standard': PlayerScoreSubmissionListSchema['~standard'] },
  response: { '~standard': PlayerScoreListResponseSchema['~standard'] },
})

export const getGamesV1LeaderboardsLeaderboardIdHandler = defineHandler({
  param: { '~standard': type({ leaderboardId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': LeaderboardSchema['~standard'] },
})

export const postGamesV1LeaderboardsLeaderboardIdScoresHandler = defineHandler({
  param: { '~standard': type({ leaderboardId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      score: 'string',
      'language?': 'string',
      'scoreTag?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlayerScoreResponseSchema['~standard'] },
})

export const getGamesV1LeaderboardsLeaderboardIdScoresCollectionHandler = defineHandler({
  param: {
    '~standard': type({
      leaderboardId: 'string',
      collection: "'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LeaderboardScoresSchema['~standard'] },
})

export const getGamesV1LeaderboardsLeaderboardIdWindowCollectionHandler = defineHandler({
  param: {
    '~standard': type({
      leaderboardId: 'string',
      collection: "'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'resultsAbove?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'returnTopIfAbsent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': LeaderboardScoresSchema['~standard'] },
})

export const getGamesV1MetagameConfigHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MetagameConfigSchema['~standard'] },
})

export const getGamesV1PlayersMeMultipleApplicationPlayerIdsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'applicationIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetMultipleApplicationPlayerIdsResponseSchema['~standard'] },
})

export const getGamesV1PlayersMePlayersCollectionHandler = defineHandler({
  param: {
    '~standard': type({ collection: "'CONNECTED' | 'VISIBLE' | 'FRIENDS_ALL'" })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlayerListResponseSchema['~standard'] },
})

export const getGamesV1PlayersMeScopedIdsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ScopedPlayerIdsSchema['~standard'] },
})

export const getGamesV1PlayersPlayerIdHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'playerIdConsistencyToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const getGamesV1PlayersPlayerIdAchievementsHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'state?': "'ALL' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'",
    })['~standard'],
  },
  response: { '~standard': PlayerAchievementListResponseSchema['~standard'] },
})

export const getGamesV1PlayersPlayerIdCategoriesCollectionHandler = defineHandler({
  param: {
    '~standard': type({ playerId: 'string', collection: "'COLLECTION_UNSPECIFIED' | 'ALL'" })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CategoryListResponseSchema['~standard'] },
})

export const getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpanHandler =
  defineHandler({
    param: {
      '~standard': type({
        playerId: 'string',
        leaderboardId: 'string',
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
      })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'includeRankType?':
          "'INCLUDE_RANK_TYPE_UNSPECIFIED' | 'ALL' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': PlayerLeaderboardScoreListResponseSchema['~standard'] },
  })

export const getGamesV1PlayersPlayerIdSnapshotsHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SnapshotListResponseSchema['~standard'] },
})

export const getGamesV1RevisionsCheckHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      clientRevision: 'string',
    })['~standard'],
  },
  response: { '~standard': RevisionCheckResponseSchema['~standard'] },
})

export const getGamesV1SnapshotsSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ snapshotId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': SnapshotSchema['~standard'] },
})

export const getGamesV1StatsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': StatsResponseSchema['~standard'] },
})
