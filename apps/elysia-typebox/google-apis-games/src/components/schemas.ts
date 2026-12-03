import { t } from 'elysia'

export const AchievementDefinitionSchema = t.Object(
  {
    achievementType: t.Optional(
      t.UnionEnum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'], {
        description: 'The type of the achievement.',
        default: undefined,
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the achievement.' })),
    experiencePoints: t.Optional(
      t.String({
        description: 'Experience points which will be earned when unlocking this achievement.',
      }),
    ),
    formattedTotalSteps: t.Optional(
      t.String({ description: 'The total steps for an incremental achievement as a string.' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the achievement.' })),
    initialState: t.Optional(
      t.UnionEnum(['INITIAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED'], {
        description: 'The initial state of the achievement.',
        default: undefined,
      }),
    ),
    isRevealedIconUrlDefault: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the revealed icon image being returned is a default image, or is provided by the game.',
      }),
    ),
    isUnlockedIconUrlDefault: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the unlocked icon image being returned is a default image, or is game-provided.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinition`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the achievement.' })),
    revealedIconUrl: t.Optional(
      t.String({ description: 'The image URL for the revealed achievement icon.' }),
    ),
    totalSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total steps for an incremental achievement.',
      }),
    ),
    unlockedIconUrl: t.Optional(
      t.String({ description: 'The image URL for the unlocked achievement icon.' }),
    ),
  },
  { description: 'An achievement definition object.' },
)

export const AchievementDefinitionsListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(AchievementDefinitionSchema, { description: 'The achievement definitions.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinitionsListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { description: 'A list of achievement definition objects.' },
)

export const AchievementIncrementResponseSchema = t.Object(
  {
    currentSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current steps recorded for this incremental achievement.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementIncrementResponse`.',
      }),
    ),
    newlyUnlocked: t.Optional(
      t.Boolean({
        description:
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
      }),
    ),
  },
  { description: 'An achievement increment response' },
)

export const AchievementRevealResponseSchema = t.Object(
  {
    currentState: t.Optional(
      t.UnionEnum(['REVEAL_ACHIEVEMENT_STATE_UNSPECIFIED', 'REVEALED', 'UNLOCKED'], {
        description:
          'The current state of the achievement for which a reveal was attempted. This might be `UNLOCKED` if the achievement was already unlocked.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementRevealResponse`.',
      }),
    ),
  },
  { description: 'An achievement reveal response' },
)

export const AchievementSetStepsAtLeastResponseSchema = t.Object(
  {
    currentSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current steps recorded for this incremental achievement.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementSetStepsAtLeastResponse`.',
      }),
    ),
    newlyUnlocked: t.Optional(
      t.Boolean({
        description:
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
      }),
    ),
  },
  { description: 'An achievement set steps at least response.' },
)

export const AchievementUnlockResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUnlockResponse`.',
      }),
    ),
    newlyUnlocked: t.Optional(
      t.Boolean({
        description:
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
      }),
    ),
  },
  { description: 'An achievement unlock response' },
)

export const GamesAchievementIncrementSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementIncrement`.',
      }),
    ),
    requestId: t.Optional(
      t.String({ description: 'The requestId associated with an increment to an achievement.' }),
    ),
    steps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of steps to be incremented.',
      }),
    ),
  },
  { description: 'The payload to request to increment an achievement.' },
)

export const GamesAchievementSetStepsAtLeastSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementSetStepsAtLeast`.',
      }),
    ),
    steps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum number of steps for the achievement to be set to.',
      }),
    ),
  },
  { description: 'The payload to request to increment an achievement.' },
)

export const AchievementUpdateRequestSchema = t.Object(
  {
    achievementId: t.Optional(
      t.String({ description: 'The achievement this update is being applied to.' }),
    ),
    incrementPayload: t.Optional(GamesAchievementIncrementSchema),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateRequest`.',
      }),
    ),
    setStepsAtLeastPayload: t.Optional(GamesAchievementSetStepsAtLeastSchema),
    updateType: t.Optional(
      t.UnionEnum(
        [
          'ACHIEVEMENT_UPDATE_TYPE_UNSPECIFIED',
          'REVEAL',
          'UNLOCK',
          'INCREMENT',
          'SET_STEPS_AT_LEAST',
        ],
        { description: 'The type of update being applied.', default: undefined },
      ),
    ),
  },
  { description: 'A request to update an achievement.' },
)

export const AchievementUpdateMultipleRequestSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
      }),
    ),
    updates: t.Optional(
      t.Array(AchievementUpdateRequestSchema, {
        description: 'The individual achievement update requests.',
      }),
    ),
  },
  { description: 'A list of achievement update requests.' },
)

export const AchievementUpdateResponseSchema = t.Object(
  {
    achievementId: t.Optional(
      t.String({ description: 'The achievement this update is was applied to.' }),
    ),
    currentState: t.Optional(
      t.UnionEnum(['UPDATED_ACHIEVEMENT_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED'], {
        description: 'The current state of the achievement.',
        default: undefined,
      }),
    ),
    currentSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current steps recorded for this achievement if it is incremental.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateResponse`.',
      }),
    ),
    newlyUnlocked: t.Optional(
      t.Boolean({
        description:
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
      }),
    ),
    updateOccurred: t.Optional(
      t.Boolean({
        description: 'Whether the requested updates actually affected the achievement.',
      }),
    ),
  },
  { description: 'An updated achievement.' },
)

export const AchievementUpdateMultipleResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleResponse`.',
      }),
    ),
    updatedAchievements: t.Optional(
      t.Array(AchievementUpdateResponseSchema, {
        description: 'The updated state of the achievements.',
      }),
    ),
  },
  { description: 'Response message for UpdateMultipleAchievements rpc.' },
)

export const ImageAssetSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the asset.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#imageAsset`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the asset.' })),
    url: t.Optional(t.String({ description: 'The URL of the asset.' })),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the asset.',
      }),
    ),
  },
  { description: 'An image asset object.' },
)

export const ApplicationCategorySchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationCategory`.',
      }),
    ),
    primary: t.Optional(t.String({ description: 'The primary category.' })),
    secondary: t.Optional(t.String({ description: 'The secondary category.' })),
  },
  { description: 'An application category object.' },
)

export const InstanceAndroidDetailsSchema = t.Object(
  {
    enablePiracyCheck: t.Optional(
      t.Boolean({ description: 'Flag indicating whether the anti-piracy check is enabled.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceAndroidDetails`.',
      }),
    ),
    packageName: t.Optional(
      t.String({ description: 'Android package name which maps to Google Play URL.' }),
    ),
    preferred: t.Optional(
      t.Boolean({
        description: 'Indicates that this instance is the default for new installations.',
      }),
    ),
  },
  { description: 'The Android instance details resource.' },
)

export const InstanceIosDetailsSchema = t.Object(
  {
    bundleIdentifier: t.Optional(t.String({ description: 'Bundle identifier.' })),
    itunesAppId: t.Optional(t.String({ description: 'iTunes App ID.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceIosDetails`.',
      }),
    ),
    preferredForIpad: t.Optional(
      t.Boolean({
        description:
          'Indicates that this instance is the default for new installations on iPad devices.',
      }),
    ),
    preferredForIphone: t.Optional(
      t.Boolean({
        description:
          'Indicates that this instance is the default for new installations on iPhone devices.',
      }),
    ),
    supportIpad: t.Optional(
      t.Boolean({ description: 'Flag to indicate if this instance supports iPad.' }),
    ),
    supportIphone: t.Optional(
      t.Boolean({ description: 'Flag to indicate if this instance supports iPhone.' }),
    ),
  },
  { description: 'The iOS details resource.' },
)

export const InstanceWebDetailsSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceWebDetails`.',
      }),
    ),
    launchUrl: t.Optional(t.String({ description: 'Launch URL for the game.' })),
    preferred: t.Optional(
      t.Boolean({
        description: 'Indicates that this instance is the default for new installations.',
      }),
    ),
  },
  { description: 'The Web details resource.' },
)

export const InstanceSchema = t.Object(
  {
    acquisitionUri: t.Optional(
      t.String({ description: 'URI which shows where a user can acquire this instance.' }),
    ),
    androidInstance: t.Optional(InstanceAndroidDetailsSchema),
    iosInstance: t.Optional(InstanceIosDetailsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instance`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Localized display name.' })),
    platformType: t.Optional(
      t.UnionEnum(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP'], {
        description: 'The platform type.',
        default: undefined,
      }),
    ),
    realtimePlay: t.Optional(
      t.Boolean({ description: 'Flag to show if this game instance supports realtime play.' }),
    ),
    turnBasedPlay: t.Optional(
      t.Boolean({ description: 'Flag to show if this game instance supports turn based play.' }),
    ),
    webInstance: t.Optional(InstanceWebDetailsSchema),
  },
  { description: 'The Instance resource.' },
)

export const ApplicationSchema = t.Object(
  {
    achievement_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of achievements visible to the currently authenticated player.',
      }),
    ),
    assets: t.Optional(
      t.Array(ImageAssetSchema, { description: 'The assets of the application.' }),
    ),
    author: t.Optional(t.String({ description: 'The author of the application.' })),
    category: t.Optional(ApplicationCategorySchema),
    description: t.Optional(t.String({ description: 'The description of the application.' })),
    enabledFeatures: t.Optional(
      t.Array(
        t.UnionEnum(['APPLICATION_FEATURE_UNSPECIFIED', 'SNAPSHOTS'], { default: undefined }),
        { description: 'A list of features that have been enabled for the application.' },
      ),
    ),
    id: t.Optional(t.String({ description: 'The ID of the application.' })),
    instances: t.Optional(
      t.Array(InstanceSchema, { description: 'The instances of the application.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#application`.',
      }),
    ),
    lastUpdatedTimestamp: t.Optional(
      t.String({ description: 'The last updated timestamp of the application.' }),
    ),
    leaderboard_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of leaderboards visible to the currently authenticated player.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the application.' })),
    themeColor: t.Optional(
      t.String({
        description:
          'A hint to the client UI for what color to use as an app-themed color. The color is given as an RGB triplet (e.g. "E0E0E0").',
      }),
    ),
  },
  { description: 'The Application resource.' },
)

export const ApplicationPlayerIdSchema = t.Object(
  {
    applicationId: t.Optional(
      t.String({ description: 'The application that this player identifier is for.' }),
    ),
    playerId: t.Optional(t.String({ description: 'The player identifier for the application.' })),
  },
  { description: 'Primary scoped player identifier for an application.' },
)

export const ApplicationVerifyResponseSchema = t.Object(
  {
    alternate_player_id: t.Optional(
      t.String({
        description:
          'An alternate ID that was once used for the player that was issued the auth token used in this request. (This field is not normally populated.)',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationVerifyResponse`.',
      }),
    ),
    player_id: t.Optional(
      t.String({
        description: 'The ID of the player that was issued the auth token used in this request.',
      }),
    ),
  },
  { description: 'A third party application verification response resource.' },
)

export const CategorySchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'The category name.' })),
    experiencePoints: t.Optional(
      t.String({ description: 'Experience points earned in this category.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#category`.',
      }),
    ),
  },
  { description: 'Data related to individual game categories.' },
)

export const CategoryListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(CategorySchema, { description: 'The list of categories with usage data.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#categoryListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { description: 'A third party list metagame categories response.' },
)

export const EndPointSchema = t.Object(
  {
    url: t.Optional(
      t.String({
        description: 'A URL suitable for loading in a web browser for the requested endpoint.',
      }),
    ),
  },
  { description: 'Container for a URL end point of the requested type.' },
)

export const EventPeriodRangeSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodRange`.',
      }),
    ),
    periodEndMillis: t.Optional(
      t.String({
        description:
          'The time when this update period ends, in millis, since 1970 UTC (Unix Epoch).',
      }),
    ),
    periodStartMillis: t.Optional(
      t.String({
        description:
          'The time when this update period begins, in millis, since 1970 UTC (Unix Epoch).',
      }),
    ),
  },
  { description: 'An event period time range.' },
)

export const EventBatchRecordFailureSchema = t.Object(
  {
    failureCause: t.Optional(
      t.UnionEnum(
        [
          'EVENT_FAILURE_CAUSE_UNSPECIFIED',
          'TOO_LARGE',
          'TIME_PERIOD_EXPIRED',
          'TIME_PERIOD_SHORT',
          'TIME_PERIOD_LONG',
          'ALREADY_UPDATED',
          'RECORD_RATE_HIGH',
        ],
        { description: 'The cause for the update failure.', default: undefined },
      ),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventBatchRecordFailure`.',
      }),
    ),
    range: t.Optional(EventPeriodRangeSchema),
  },
  { description: 'A batch update failure resource.' },
)

export const EventChildSchema = t.Object(
  {
    childId: t.Optional(t.String({ description: 'The ID of the child event.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventChild`.',
      }),
    ),
  },
  { description: 'An event child relationship resource.' },
)

export const EventDefinitionSchema = t.Object(
  {
    childEvents: t.Optional(
      t.Array(EventChildSchema, {
        description: 'A list of events that are a child of this event.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Description of what this event represents.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The name to display for the event.' })),
    id: t.Optional(t.String({ description: 'The ID of the event.' })),
    imageUrl: t.Optional(
      t.String({ description: 'The base URL for the image that represents the event.' }),
    ),
    isDefaultImageUrl: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinition`.',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['EVENT_VISIBILITY_UNSPECIFIED', 'REVEALED', 'HIDDEN'], {
        description: 'The visibility of event being tracked in this definition.',
        default: undefined,
      }),
    ),
  },
  { description: 'An event definition resource.' },
)

export const EventDefinitionListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(EventDefinitionSchema, { description: 'The event definitions.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinitionListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { description: 'A ListDefinitions response.' },
)

export const EventUpdateRequestSchema = t.Object(
  {
    definitionId: t.Optional(
      t.String({ description: 'The ID of the event being modified in this update.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateRequest`.',
      }),
    ),
    updateCount: t.Optional(
      t.String({ description: 'The number of times this event occurred in this time period.' }),
    ),
  },
  { description: 'An event period update resource.' },
)

export const EventPeriodUpdateSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodUpdate`.',
      }),
    ),
    timePeriod: t.Optional(EventPeriodRangeSchema),
    updates: t.Optional(
      t.Array(EventUpdateRequestSchema, {
        description: 'The updates being made for this time period.',
      }),
    ),
  },
  { description: 'An event period update resource.' },
)

export const EventRecordFailureSchema = t.Object(
  {
    eventId: t.Optional(t.String({ description: 'The ID of the event that was not updated.' })),
    failureCause: t.Optional(
      t.UnionEnum(['EVENT_UPDATE_FAILURE_CAUSE_UNSPECIFIED', 'NOT_FOUND', 'INVALID_UPDATE_VALUE'], {
        description: 'The cause for the update failure.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordFailure`.',
      }),
    ),
  },
  { description: 'An event update failure resource.' },
)

export const EventRecordRequestSchema = t.Object(
  {
    currentTimeMillis: t.Optional(
      t.String({
        description:
          'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
      }),
    ),
    requestId: t.Optional(
      t.String({ description: 'The request ID used to identify this attempt to record events.' }),
    ),
    timePeriods: t.Optional(
      t.Array(EventPeriodUpdateSchema, {
        description: 'A list of the time period updates being made in this request.',
      }),
    ),
  },
  { description: 'An event period update resource.' },
)

export const PlayerEventSchema = t.Object(
  {
    definitionId: t.Optional(t.String({ description: 'The ID of the event definition.' })),
    formattedNumEvents: t.Optional(
      t.String({
        description:
          'The current number of times this event has occurred, as a string. The formatting of this string depends on the configuration of your event in the Play Games Developer Console.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEvent`.',
      }),
    ),
    numEvents: t.Optional(
      t.String({ description: 'The current number of times this event has occurred.' }),
    ),
    playerId: t.Optional(t.String({ description: 'The ID of the player.' })),
  },
  { description: 'An event status resource.' },
)

export const EventUpdateResponseSchema = t.Object(
  {
    batchFailures: t.Optional(
      t.Array(EventBatchRecordFailureSchema, {
        description: 'Any batch-wide failures which occurred applying updates.',
      }),
    ),
    eventFailures: t.Optional(
      t.Array(EventRecordFailureSchema, {
        description: 'Any failures updating a particular event.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateResponse`.',
      }),
    ),
    playerEvents: t.Optional(
      t.Array(PlayerEventSchema, { description: 'The current status of any updated events' }),
    ),
  },
  { description: 'An event period update resource.' },
)

export const GetMultipleApplicationPlayerIdsResponseSchema = t.Object(
  {
    playerIds: t.ReadonlyOptional(
      t.Array(ApplicationPlayerIdSchema, {
        description:
          'Output only. The requested applications along with the scoped ids for tha player, if that player has an id for the application. If not, the application is not included in the response.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Response message for GetMultipleApplicationPlayerIds rpc.' },
)

export const LeaderboardSchema = t.Object(
  {
    iconUrl: t.Optional(t.String({ description: 'The icon for the leaderboard.' })),
    id: t.Optional(t.String({ description: 'The leaderboard ID.' })),
    isIconUrlDefault: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboard`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the leaderboard.' })),
    order: t.Optional(
      t.UnionEnum(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER'], {
        description: 'How scores are ordered.',
        default: undefined,
      }),
    ),
  },
  { description: 'The Leaderboard resource.' },
)

export const PlayerLevelSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLevel`.',
      }),
    ),
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The level for the user.',
      }),
    ),
    maxExperiencePoints: t.Optional(
      t.String({ description: 'The maximum experience points for this level.' }),
    ),
    minExperiencePoints: t.Optional(
      t.String({ description: 'The minimum experience points for this level.' }),
    ),
  },
  { description: "1P/3P metadata about a user's level." },
)

export const PlayerExperienceInfoSchema = t.Object(
  {
    currentExperiencePoints: t.Optional(
      t.String({ description: 'The current number of experience points for the player.' }),
    ),
    currentLevel: t.Optional(PlayerLevelSchema),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerExperienceInfo`.',
      }),
    ),
    lastLevelUpTimestampMillis: t.Optional(
      t.String({
        description:
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
      }),
    ),
    nextLevel: t.Optional(PlayerLevelSchema),
  },
  { description: "1P/3P metadata about the player's experience." },
)

export const ProfileSettingsSchema = t.Object(
  {
    friendsListVisibility: t.Optional(
      t.UnionEnum(
        ['FRIENDS_LIST_VISIBILITY_UNSPECIFIED', 'VISIBLE', 'REQUEST_REQUIRED', 'UNAVAILABLE'],
        { default: undefined },
      ),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#profileSettings`.',
      }),
    ),
    profileVisible: t.Optional(
      t.Boolean({
        description: "Whether the player's profile is visible to the currently signed in player.",
      }),
    ),
  },
  { description: 'Profile settings' },
)

export const PlayerSchema = t.Object(
  {
    avatarImageUrl: t.Optional(
      t.String({ description: 'The base URL for the image that represents the player.' }),
    ),
    bannerUrlLandscape: t.Optional(
      t.String({ description: 'The url to the landscape mode player banner image.' }),
    ),
    bannerUrlPortrait: t.Optional(
      t.String({ description: 'The url to the portrait mode player banner image.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The name to display for the player.' })),
    experienceInfo: t.Optional(PlayerExperienceInfoSchema),
    friendStatus: t.Optional(
      t.UnionEnum(['FRIEND_STATUS_UNSPECIFIED', 'NO_RELATIONSHIP', 'FRIEND'], {
        description:
          'The friend status of the given player, relative to the requester. This is unset if the player is not sharing their friends list with the game.',
        default: undefined,
      }),
    ),
    gamePlayerId: t.Optional(
      t.String({ description: 'Per-application unique player identifier.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#player`',
      }),
    ),
    name: t.Optional(
      t.Object(
        {
          familyName: t.Optional(
            t.String({
              description:
                'The family name of this player. In some places, this is known as the last name.',
            }),
          ),
          givenName: t.Optional(
            t.String({
              description:
                'The given name of this player. In some places, this is known as the first name.',
            }),
          ),
        },
        { description: 'A representation of the individual components of the name.' },
      ),
    ),
    originalPlayerId: t.Optional(
      t.String({
        description:
          'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
      }),
    ),
    playerId: t.Optional(t.String({ description: 'The ID of the player.' })),
    profileSettings: t.Optional(ProfileSettingsSchema),
    title: t.Optional(
      t.String({ description: "The player's title rewarded for their game activities." }),
    ),
  },
  { description: 'A Player resource.' },
)

export const LeaderboardEntrySchema = t.Object(
  {
    formattedScore: t.Optional(
      t.String({ description: 'The localized string for the numerical value of this score.' }),
    ),
    formattedScoreRank: t.Optional(
      t.String({
        description: 'The localized string for the rank of this score for this leaderboard.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardEntry`.',
      }),
    ),
    player: t.Optional(PlayerSchema),
    scoreRank: t.Optional(
      t.String({ description: 'The rank of this score for this leaderboard.' }),
    ),
    scoreTag: t.Optional(
      t.String({
        description:
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    scoreValue: t.Optional(t.String({ description: 'The numerical value of this score.' })),
    timeSpan: t.Optional(
      t.UnionEnum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'], {
        description: 'The time span of this high score.',
        default: undefined,
      }),
    ),
    writeTimestampMillis: t.Optional(
      t.String({
        description:
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
      }),
    ),
  },
  { description: 'The Leaderboard Entry resource.' },
)

export const LeaderboardListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(LeaderboardSchema, { description: 'The leaderboards.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { description: 'A list of leaderboard objects.' },
)

export const LeaderboardScoreRankSchema = t.Object(
  {
    formattedNumScores: t.Optional(
      t.String({ description: 'The number of scores in the leaderboard as a string.' }),
    ),
    formattedRank: t.Optional(
      t.String({ description: 'The rank in the leaderboard as a string.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScoreRank`.',
      }),
    ),
    numScores: t.Optional(t.String({ description: 'The number of scores in the leaderboard.' })),
    rank: t.Optional(t.String({ description: 'The rank in the leaderboard.' })),
  },
  { description: 'A score rank in a leaderboard.' },
)

export const LeaderboardScoresSchema = t.Object(
  {
    items: t.Optional(
      t.Array(LeaderboardEntrySchema, { description: 'The scores in the leaderboard.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScores`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
    numScores: t.Optional(
      t.String({ description: 'The total number of scores in the leaderboard.' }),
    ),
    playerScore: t.Optional(LeaderboardEntrySchema),
    prevPageToken: t.Optional(
      t.String({ description: 'The pagination token for the previous page of results.' }),
    ),
  },
  { description: 'A ListScores response.' },
)

export const MetagameConfigSchema = t.Object(
  {
    currentVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Current version of the metagame configuration data. When this data is updated, the version number will be increased by one.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#metagameConfig`.',
      }),
    ),
    playerLevels: t.Optional(
      t.Array(PlayerLevelSchema, { description: 'The list of player levels.' }),
    ),
  },
  { description: 'The metagame config resource' },
)

export const PlayerAchievementSchema = t.Object(
  {
    achievementState: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED', 'UNLOCKED'], {
        description: 'The state of the achievement.',
        default: undefined,
      }),
    ),
    currentSteps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current steps for an incremental achievement.',
      }),
    ),
    experiencePoints: t.Optional(
      t.String({
        description:
          'Experience points earned for the achievement. This field is absent for achievements that have not yet been unlocked and 0 for achievements that have been unlocked by testers but that are unpublished.',
      }),
    ),
    formattedCurrentStepsString: t.Optional(
      t.String({ description: 'The current steps for an incremental achievement as a string.' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the achievement.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievement`.',
      }),
    ),
    lastUpdatedTimestamp: t.Optional(
      t.String({
        description: "The timestamp of the last modification to this achievement's state.",
      }),
    ),
  },
  { description: 'An achievement object.' },
)

export const PlayerAchievementListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(PlayerAchievementSchema, { description: 'The achievements.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievementListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { description: 'A list of achievement objects.' },
)

export const PlayerEventListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(PlayerEventSchema, { description: 'The player events.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEventListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { description: 'A ListByPlayer response.' },
)

export const PlayerLeaderboardScoreSchema = t.Object(
  {
    friendsRank: t.Optional(LeaderboardScoreRankSchema),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScore`.',
      }),
    ),
    leaderboard_id: t.Optional(
      t.String({ description: 'The ID of the leaderboard this score is in.' }),
    ),
    publicRank: t.Optional(LeaderboardScoreRankSchema),
    scoreString: t.Optional(t.String({ description: 'The formatted value of this score.' })),
    scoreTag: t.Optional(
      t.String({
        description:
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    scoreValue: t.Optional(t.String({ description: 'The numerical value of this score.' })),
    socialRank: t.Optional(LeaderboardScoreRankSchema),
    timeSpan: t.Optional(
      t.UnionEnum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'], {
        description: 'The time span of this score.',
        default: undefined,
      }),
    ),
    writeTimestamp: t.Optional(
      t.String({
        description:
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
      }),
    ),
  },
  { description: 'A player leaderboard score object.' },
)

export const PlayerLeaderboardScoreListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(PlayerLeaderboardScoreSchema, { description: 'The leaderboard scores.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScoreListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
    player: t.Optional(PlayerSchema),
  },
  { description: 'A list of player leaderboard scores.' },
)

export const PlayerListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(PlayerSchema, { description: 'The players.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { description: 'A third party player list response.' },
)

export const PlayerScoreSchema = t.Object(
  {
    formattedScore: t.Optional(
      t.String({ description: 'The formatted score for this player score.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScore`.',
      }),
    ),
    score: t.Optional(t.String({ description: 'The numerical value for this player score.' })),
    scoreTag: t.Optional(
      t.String({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    timeSpan: t.Optional(
      t.UnionEnum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'], {
        description: 'The time span for this player score.',
        default: undefined,
      }),
    ),
  },
  { description: 'A player score.' },
)

export const PlayerScoreResponseSchema = t.Object(
  {
    beatenScoreTimeSpans: t.Optional(
      t.Array(
        t.UnionEnum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY'], {
          default: undefined,
        }),
        {
          description:
            'The time spans where the submitted score is better than the existing score for that time span.',
        },
      ),
    ),
    formattedScore: t.Optional(
      t.String({ description: 'The formatted value of the submitted score.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreResponse`.',
      }),
    ),
    leaderboardId: t.Optional(
      t.String({ description: 'The leaderboard ID that this score was submitted to.' }),
    ),
    scoreTag: t.Optional(
      t.String({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    unbeatenScores: t.Optional(
      t.Array(PlayerScoreSchema, {
        description:
          "The scores in time spans that have not been beaten. As an example, the submitted score may be better than the player's `DAILY` score, but not better than the player's scores for the `WEEKLY` or `ALL_TIME` time spans.",
      }),
    ),
  },
  { description: 'A list of leaderboard entry resources.' },
)

export const PlayerScoreListResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreListResponse`.',
      }),
    ),
    submittedScores: t.Optional(
      t.Array(PlayerScoreResponseSchema, { description: 'The score submissions statuses.' }),
    ),
  },
  { description: 'A list of score submission statuses.' },
)

export const ScoreSubmissionSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#scoreSubmission`.',
      }),
    ),
    leaderboardId: t.Optional(
      t.String({ description: 'The leaderboard this score is being submitted to.' }),
    ),
    score: t.Optional(t.String({ description: 'The new score being submitted.' })),
    scoreTag: t.Optional(
      t.String({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    signature: t.Optional(
      t.String({
        description:
          'Signature Values will contain URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
  },
  { description: 'A request to submit a score to leaderboards.' },
)

export const PlayerScoreSubmissionListSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
      }),
    ),
    scores: t.Optional(t.Array(ScoreSubmissionSchema, { description: 'The score submissions.' })),
  },
  { description: 'A list of score submission requests.' },
)

export const RevisionCheckResponseSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'The version of the API this client revision should use when calling API methods.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#revisionCheckResponse`.',
      }),
    ),
    revisionStatus: t.Optional(
      t.UnionEnum(['REVISION_STATUS_UNSPECIFIED', 'OK', 'DEPRECATED', 'INVALID'], {
        description: 'The result of the revision check.',
        default: undefined,
      }),
    ),
  },
  { description: 'A third party checking a revision response.' },
)

export const ScopedPlayerIdsSchema = t.Object(
  {
    developerPlayerKey: t.Optional(
      t.String({
        description:
          'Identifier of the player across all games of the given developer. Every player has the same developer_player_key in all games of one developer. Developer player key changes for the game if the game is transferred to another developer. Note that game_player_id will stay unchanged.',
      }),
    ),
    gamePlayerId: t.Optional(
      t.String({
        description:
          'Game-scoped player identifier. This is the same id that is returned in GetPlayer game_player_id field.',
      }),
    ),
  },
  { description: 'Scoped player identifiers.' },
)

export const SnapshotImageSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the image.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotImage`.',
      }),
    ),
    mime_type: t.Optional(t.String({ description: 'The MIME type of the image.' })),
    url: t.Optional(
      t.String({
        description:
          'The URL of the image. This URL may be invalidated at any time and should not be cached.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the image.',
      }),
    ),
  },
  { description: 'An image of a snapshot.' },
)

export const SnapshotSchema = t.Object(
  {
    coverImage: t.Optional(SnapshotImageSchema),
    description: t.Optional(t.String({ description: 'The description of this snapshot.' })),
    driveId: t.Optional(
      t.String({
        description:
          'The ID of the file underlying this snapshot in the Drive API. Only present if the snapshot is a view on a Drive file and the file is owned by the caller.',
      }),
    ),
    durationMillis: t.Optional(
      t.String({ description: 'The duration associated with this snapshot, in millis.' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the snapshot.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshot`.',
      }),
    ),
    lastModifiedMillis: t.Optional(
      t.String({
        description:
          'The timestamp (in millis since Unix epoch) of the last modification to this snapshot.',
      }),
    ),
    progressValue: t.Optional(
      t.String({
        description:
          'The progress value (64-bit integer set by developer) associated with this snapshot.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of this snapshot.' })),
    type: t.Optional(
      t.UnionEnum(['SNAPSHOT_TYPE_UNSPECIFIED', 'SAVE_GAME'], {
        description: 'The type of this snapshot.',
        default: undefined,
      }),
    ),
    uniqueName: t.Optional(
      t.String({ description: 'The unique name provided when the snapshot was created.' }),
    ),
  },
  { description: 'An snapshot object.' },
)

export const SnapshotListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(SnapshotSchema, { description: 'The snapshots.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token corresponding to the next page of results. If there are no more results, the token is omitted.',
      }),
    ),
  },
  { description: 'A third party list snapshots response.' },
)

export const StatsResponseSchema = t.Object(
  {
    avg_session_length_minutes: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Average session length in minutes of the player. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
      }),
    ),
    churn_probability: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The probability of the player not returning to play the game in the next day. E.g., 0, 0.1, 0.5, ..., 1.0. Not populated if there is not enough information.',
      }),
    ),
    days_since_last_played: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days since the player last played this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      }),
    ),
    high_spender_probability: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The probability of the player going to spend beyond a threshold amount of money. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#statsResponse`.',
      }),
    ),
    num_purchases: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of in-app purchases made by the player in this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      }),
    ),
    num_sessions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The approximate number of sessions of the player within the last 28 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      }),
    ),
    num_sessions_percentile: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The approximation of the sessions percentile of the player within the last 30 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
      }),
    ),
    spend_percentile: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The approximate spend percentile of the player in this game. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
      }),
    ),
    spend_probability: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The probability of the player going to spend the game in the next seven days. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
      }),
    ),
    total_spend_next_28_days: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The predicted amount of money that the player going to spend in the next 28 days. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
      }),
    ),
  },
  { description: 'A third party stats resource.' },
)
