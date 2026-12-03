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

export const AchievementDefinitionSchema = Type.Object(
  {
    achievementType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACHIEVEMENT_TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('INCREMENTAL'),
        ],
        { description: 'The type of the achievement.' },
      ),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the achievement.' })),
    experiencePoints: Type.Optional(
      Type.String({
        description: 'Experience points which will be earned when unlocking this achievement.',
      }),
    ),
    formattedTotalSteps: Type.Optional(
      Type.String({ description: 'The total steps for an incremental achievement as a string.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the achievement.' })),
    initialState: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIAL_ACHIEVEMENT_STATE_UNSPECIFIED'),
          Type.Literal('HIDDEN'),
          Type.Literal('REVEALED'),
          Type.Literal('UNLOCKED'),
        ],
        { description: 'The initial state of the achievement.' },
      ),
    ),
    isRevealedIconUrlDefault: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the revealed icon image being returned is a default image, or is provided by the game.',
      }),
    ),
    isUnlockedIconUrlDefault: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the unlocked icon image being returned is a default image, or is game-provided.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinition`.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the achievement.' })),
    revealedIconUrl: Type.Optional(
      Type.String({ description: 'The image URL for the revealed achievement icon.' }),
    ),
    totalSteps: Type.Optional(
      Type.Integer({ description: 'The total steps for an incremental achievement.' }),
    ),
    unlockedIconUrl: Type.Optional(
      Type.String({ description: 'The image URL for the unlocked achievement icon.' }),
    ),
  },
  { ref: 'AchievementDefinition', description: 'An achievement definition object.' },
)

export type AchievementDefinition = Static<typeof AchievementDefinitionSchema>

export const AchievementDefinitionsListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(AchievementDefinitionSchema, { description: 'The achievement definitions.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementDefinitionsListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  {
    ref: 'AchievementDefinitionsListResponse',
    description: 'A list of achievement definition objects.',
  },
)

export type AchievementDefinitionsListResponse = Static<
  typeof AchievementDefinitionsListResponseSchema
>

export const AchievementIncrementResponseSchema = Type.Object(
  {
    currentSteps: Type.Optional(
      Type.Integer({ description: 'The current steps recorded for this incremental achievement.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementIncrementResponse`.',
      }),
    ),
    newlyUnlocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
      }),
    ),
  },
  { ref: 'AchievementIncrementResponse', description: 'An achievement increment response' },
)

export type AchievementIncrementResponse = Static<typeof AchievementIncrementResponseSchema>

export const AchievementRevealResponseSchema = Type.Object(
  {
    currentState: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVEAL_ACHIEVEMENT_STATE_UNSPECIFIED'),
          Type.Literal('REVEALED'),
          Type.Literal('UNLOCKED'),
        ],
        {
          description:
            'The current state of the achievement for which a reveal was attempted. This might be `UNLOCKED` if the achievement was already unlocked.',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementRevealResponse`.',
      }),
    ),
  },
  { ref: 'AchievementRevealResponse', description: 'An achievement reveal response' },
)

export type AchievementRevealResponse = Static<typeof AchievementRevealResponseSchema>

export const AchievementSetStepsAtLeastResponseSchema = Type.Object(
  {
    currentSteps: Type.Optional(
      Type.Integer({ description: 'The current steps recorded for this incremental achievement.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementSetStepsAtLeastResponse`.',
      }),
    ),
    newlyUnlocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the current steps for the achievement has reached the number of steps required to unlock.',
      }),
    ),
  },
  {
    ref: 'AchievementSetStepsAtLeastResponse',
    description: 'An achievement set steps at least response.',
  },
)

export type AchievementSetStepsAtLeastResponse = Static<
  typeof AchievementSetStepsAtLeastResponseSchema
>

export const AchievementUnlockResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUnlockResponse`.',
      }),
    ),
    newlyUnlocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
      }),
    ),
  },
  { ref: 'AchievementUnlockResponse', description: 'An achievement unlock response' },
)

export type AchievementUnlockResponse = Static<typeof AchievementUnlockResponseSchema>

export const GamesAchievementIncrementSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementIncrement`.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({ description: 'The requestId associated with an increment to an achievement.' }),
    ),
    steps: Type.Optional(Type.Integer({ description: 'The number of steps to be incremented.' })),
  },
  {
    ref: 'GamesAchievementIncrement',
    description: 'The payload to request to increment an achievement.',
  },
)

export type GamesAchievementIncrement = Static<typeof GamesAchievementIncrementSchema>

export const GamesAchievementSetStepsAtLeastSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#GamesAchievementSetStepsAtLeast`.',
      }),
    ),
    steps: Type.Optional(
      Type.Integer({
        description: 'The minimum number of steps for the achievement to be set to.',
      }),
    ),
  },
  {
    ref: 'GamesAchievementSetStepsAtLeast',
    description: 'The payload to request to increment an achievement.',
  },
)

export type GamesAchievementSetStepsAtLeast = Static<typeof GamesAchievementSetStepsAtLeastSchema>

export const AchievementUpdateRequestSchema = Type.Object(
  {
    achievementId: Type.Optional(
      Type.String({ description: 'The achievement this update is being applied to.' }),
    ),
    incrementPayload: Type.Optional(GamesAchievementIncrementSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateRequest`.',
      }),
    ),
    setStepsAtLeastPayload: Type.Optional(GamesAchievementSetStepsAtLeastSchema),
    updateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACHIEVEMENT_UPDATE_TYPE_UNSPECIFIED'),
          Type.Literal('REVEAL'),
          Type.Literal('UNLOCK'),
          Type.Literal('INCREMENT'),
          Type.Literal('SET_STEPS_AT_LEAST'),
        ],
        { description: 'The type of update being applied.' },
      ),
    ),
  },
  { ref: 'AchievementUpdateRequest', description: 'A request to update an achievement.' },
)

export type AchievementUpdateRequest = Static<typeof AchievementUpdateRequestSchema>

export const AchievementUpdateMultipleRequestSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
      }),
    ),
    updates: Type.Optional(
      Type.Array(AchievementUpdateRequestSchema, {
        description: 'The individual achievement update requests.',
      }),
    ),
  },
  {
    ref: 'AchievementUpdateMultipleRequest',
    description: 'A list of achievement update requests.',
  },
)

export type AchievementUpdateMultipleRequest = Static<typeof AchievementUpdateMultipleRequestSchema>

export const AchievementUpdateResponseSchema = Type.Object(
  {
    achievementId: Type.Optional(
      Type.String({ description: 'The achievement this update is was applied to.' }),
    ),
    currentState: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATED_ACHIEVEMENT_STATE_UNSPECIFIED'),
          Type.Literal('HIDDEN'),
          Type.Literal('REVEALED'),
          Type.Literal('UNLOCKED'),
        ],
        { description: 'The current state of the achievement.' },
      ),
    ),
    currentSteps: Type.Optional(
      Type.Integer({
        description: 'The current steps recorded for this achievement if it is incremental.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateResponse`.',
      }),
    ),
    newlyUnlocked: Type.Optional(
      Type.Boolean({
        description:
          'Whether this achievement was newly unlocked (that is, whether the unlock request for the achievement was the first for the player).',
      }),
    ),
    updateOccurred: Type.Optional(
      Type.Boolean({
        description: 'Whether the requested updates actually affected the achievement.',
      }),
    ),
  },
  { ref: 'AchievementUpdateResponse', description: 'An updated achievement.' },
)

export type AchievementUpdateResponse = Static<typeof AchievementUpdateResponseSchema>

export const AchievementUpdateMultipleResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleResponse`.',
      }),
    ),
    updatedAchievements: Type.Optional(
      Type.Array(AchievementUpdateResponseSchema, {
        description: 'The updated state of the achievements.',
      }),
    ),
  },
  {
    ref: 'AchievementUpdateMultipleResponse',
    description: 'Response message for UpdateMultipleAchievements rpc.',
  },
)

export type AchievementUpdateMultipleResponse = Static<
  typeof AchievementUpdateMultipleResponseSchema
>

export const ImageAssetSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'The height of the asset.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#imageAsset`.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the asset.' })),
    url: Type.Optional(Type.String({ description: 'The URL of the asset.' })),
    width: Type.Optional(Type.Integer({ description: 'The width of the asset.' })),
  },
  { ref: 'ImageAsset', description: 'An image asset object.' },
)

export type ImageAsset = Static<typeof ImageAssetSchema>

export const ApplicationCategorySchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationCategory`.',
      }),
    ),
    primary: Type.Optional(Type.String({ description: 'The primary category.' })),
    secondary: Type.Optional(Type.String({ description: 'The secondary category.' })),
  },
  { ref: 'ApplicationCategory', description: 'An application category object.' },
)

export type ApplicationCategory = Static<typeof ApplicationCategorySchema>

export const InstanceAndroidDetailsSchema = Type.Object(
  {
    enablePiracyCheck: Type.Optional(
      Type.Boolean({ description: 'Flag indicating whether the anti-piracy check is enabled.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceAndroidDetails`.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({ description: 'Android package name which maps to Google Play URL.' }),
    ),
    preferred: Type.Optional(
      Type.Boolean({
        description: 'Indicates that this instance is the default for new installations.',
      }),
    ),
  },
  { ref: 'InstanceAndroidDetails', description: 'The Android instance details resource.' },
)

export type InstanceAndroidDetails = Static<typeof InstanceAndroidDetailsSchema>

export const InstanceIosDetailsSchema = Type.Object(
  {
    bundleIdentifier: Type.Optional(Type.String({ description: 'Bundle identifier.' })),
    itunesAppId: Type.Optional(Type.String({ description: 'iTunes App ID.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceIosDetails`.',
      }),
    ),
    preferredForIpad: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that this instance is the default for new installations on iPad devices.',
      }),
    ),
    preferredForIphone: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that this instance is the default for new installations on iPhone devices.',
      }),
    ),
    supportIpad: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate if this instance supports iPad.' }),
    ),
    supportIphone: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate if this instance supports iPhone.' }),
    ),
  },
  { ref: 'InstanceIosDetails', description: 'The iOS details resource.' },
)

export type InstanceIosDetails = Static<typeof InstanceIosDetailsSchema>

export const InstanceWebDetailsSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instanceWebDetails`.',
      }),
    ),
    launchUrl: Type.Optional(Type.String({ description: 'Launch URL for the game.' })),
    preferred: Type.Optional(
      Type.Boolean({
        description: 'Indicates that this instance is the default for new installations.',
      }),
    ),
  },
  { ref: 'InstanceWebDetails', description: 'The Web details resource.' },
)

export type InstanceWebDetails = Static<typeof InstanceWebDetailsSchema>

export const InstanceSchema = Type.Object(
  {
    acquisitionUri: Type.Optional(
      Type.String({ description: 'URI which shows where a user can acquire this instance.' }),
    ),
    androidInstance: Type.Optional(InstanceAndroidDetailsSchema),
    iosInstance: Type.Optional(InstanceIosDetailsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#instance`.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Localized display name.' })),
    platformType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
          Type.Literal('ANDROID'),
          Type.Literal('IOS'),
          Type.Literal('WEB_APP'),
        ],
        { description: 'The platform type.' },
      ),
    ),
    realtimePlay: Type.Optional(
      Type.Boolean({ description: 'Flag to show if this game instance supports realtime play.' }),
    ),
    turnBasedPlay: Type.Optional(
      Type.Boolean({ description: 'Flag to show if this game instance supports turn based play.' }),
    ),
    webInstance: Type.Optional(InstanceWebDetailsSchema),
  },
  { ref: 'Instance', description: 'The Instance resource.' },
)

export type Instance = Static<typeof InstanceSchema>

export const ApplicationSchema = Type.Object(
  {
    achievement_count: Type.Optional(
      Type.Integer({
        description: 'The number of achievements visible to the currently authenticated player.',
      }),
    ),
    assets: Type.Optional(
      Type.Array(ImageAssetSchema, { description: 'The assets of the application.' }),
    ),
    author: Type.Optional(Type.String({ description: 'The author of the application.' })),
    category: Type.Optional(ApplicationCategorySchema),
    description: Type.Optional(Type.String({ description: 'The description of the application.' })),
    enabledFeatures: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('APPLICATION_FEATURE_UNSPECIFIED'), Type.Literal('SNAPSHOTS')]),
        { description: 'A list of features that have been enabled for the application.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the application.' })),
    instances: Type.Optional(
      Type.Array(InstanceSchema, { description: 'The instances of the application.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#application`.',
      }),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.String({ description: 'The last updated timestamp of the application.' }),
    ),
    leaderboard_count: Type.Optional(
      Type.Integer({
        description: 'The number of leaderboards visible to the currently authenticated player.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the application.' })),
    themeColor: Type.Optional(
      Type.String({
        description:
          'A hint to the client UI for what color to use as an app-themed color. The color is given as an RGB triplet (e.g. "E0E0E0").',
      }),
    ),
  },
  { ref: 'Application', description: 'The Application resource.' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationPlayerIdSchema = Type.Object(
  {
    applicationId: Type.Optional(
      Type.String({ description: 'The application that this player identifier is for.' }),
    ),
    playerId: Type.Optional(
      Type.String({ description: 'The player identifier for the application.' }),
    ),
  },
  {
    ref: 'ApplicationPlayerId',
    description: 'Primary scoped player identifier for an application.',
  },
)

export type ApplicationPlayerId = Static<typeof ApplicationPlayerIdSchema>

export const ApplicationVerifyResponseSchema = Type.Object(
  {
    alternate_player_id: Type.Optional(
      Type.String({
        description:
          'An alternate ID that was once used for the player that was issued the auth token used in this request. (This field is not normally populated.)',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#applicationVerifyResponse`.',
      }),
    ),
    player_id: Type.Optional(
      Type.String({
        description: 'The ID of the player that was issued the auth token used in this request.',
      }),
    ),
  },
  {
    ref: 'ApplicationVerifyResponse',
    description: 'A third party application verification response resource.',
  },
)

export type ApplicationVerifyResponse = Static<typeof ApplicationVerifyResponseSchema>

export const CategorySchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'The category name.' })),
    experiencePoints: Type.Optional(
      Type.String({ description: 'Experience points earned in this category.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#category`.',
      }),
    ),
  },
  { ref: 'Category', description: 'Data related to individual game categories.' },
)

export type Category = Static<typeof CategorySchema>

export const CategoryListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(CategorySchema, { description: 'The list of categories with usage data.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#categoryListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { ref: 'CategoryListResponse', description: 'A third party list metagame categories response.' },
)

export type CategoryListResponse = Static<typeof CategoryListResponseSchema>

export const EndPointSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description: 'A URL suitable for loading in a web browser for the requested endpoint.',
      }),
    ),
  },
  { ref: 'EndPoint', description: 'Container for a URL end point of the requested type.' },
)

export type EndPoint = Static<typeof EndPointSchema>

export const EventPeriodRangeSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodRange`.',
      }),
    ),
    periodEndMillis: Type.Optional(
      Type.String({
        description:
          'The time when this update period ends, in millis, since 1970 UTC (Unix Epoch).',
      }),
    ),
    periodStartMillis: Type.Optional(
      Type.String({
        description:
          'The time when this update period begins, in millis, since 1970 UTC (Unix Epoch).',
      }),
    ),
  },
  { ref: 'EventPeriodRange', description: 'An event period time range.' },
)

export type EventPeriodRange = Static<typeof EventPeriodRangeSchema>

export const EventBatchRecordFailureSchema = Type.Object(
  {
    failureCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_FAILURE_CAUSE_UNSPECIFIED'),
          Type.Literal('TOO_LARGE'),
          Type.Literal('TIME_PERIOD_EXPIRED'),
          Type.Literal('TIME_PERIOD_SHORT'),
          Type.Literal('TIME_PERIOD_LONG'),
          Type.Literal('ALREADY_UPDATED'),
          Type.Literal('RECORD_RATE_HIGH'),
        ],
        { description: 'The cause for the update failure.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventBatchRecordFailure`.',
      }),
    ),
    range: Type.Optional(EventPeriodRangeSchema),
  },
  { ref: 'EventBatchRecordFailure', description: 'A batch update failure resource.' },
)

export type EventBatchRecordFailure = Static<typeof EventBatchRecordFailureSchema>

export const EventChildSchema = Type.Object(
  {
    childId: Type.Optional(Type.String({ description: 'The ID of the child event.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventChild`.',
      }),
    ),
  },
  { ref: 'EventChild', description: 'An event child relationship resource.' },
)

export type EventChild = Static<typeof EventChildSchema>

export const EventDefinitionSchema = Type.Object(
  {
    childEvents: Type.Optional(
      Type.Array(EventChildSchema, {
        description: 'A list of events that are a child of this event.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of what this event represents.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The name to display for the event.' })),
    id: Type.Optional(Type.String({ description: 'The ID of the event.' })),
    imageUrl: Type.Optional(
      Type.String({ description: 'The base URL for the image that represents the event.' }),
    ),
    isDefaultImageUrl: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinition`.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_VISIBILITY_UNSPECIFIED'),
          Type.Literal('REVEALED'),
          Type.Literal('HIDDEN'),
        ],
        { description: 'The visibility of event being tracked in this definition.' },
      ),
    ),
  },
  { ref: 'EventDefinition', description: 'An event definition resource.' },
)

export type EventDefinition = Static<typeof EventDefinitionSchema>

export const EventDefinitionListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(EventDefinitionSchema, { description: 'The event definitions.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventDefinitionListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { ref: 'EventDefinitionListResponse', description: 'A ListDefinitions response.' },
)

export type EventDefinitionListResponse = Static<typeof EventDefinitionListResponseSchema>

export const EventUpdateRequestSchema = Type.Object(
  {
    definitionId: Type.Optional(
      Type.String({ description: 'The ID of the event being modified in this update.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateRequest`.',
      }),
    ),
    updateCount: Type.Optional(
      Type.String({ description: 'The number of times this event occurred in this time period.' }),
    ),
  },
  { ref: 'EventUpdateRequest', description: 'An event period update resource.' },
)

export type EventUpdateRequest = Static<typeof EventUpdateRequestSchema>

export const EventPeriodUpdateSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventPeriodUpdate`.',
      }),
    ),
    timePeriod: Type.Optional(EventPeriodRangeSchema),
    updates: Type.Optional(
      Type.Array(EventUpdateRequestSchema, {
        description: 'The updates being made for this time period.',
      }),
    ),
  },
  { ref: 'EventPeriodUpdate', description: 'An event period update resource.' },
)

export type EventPeriodUpdate = Static<typeof EventPeriodUpdateSchema>

export const EventRecordFailureSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.String({ description: 'The ID of the event that was not updated.' }),
    ),
    failureCause: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_UPDATE_FAILURE_CAUSE_UNSPECIFIED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('INVALID_UPDATE_VALUE'),
        ],
        { description: 'The cause for the update failure.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordFailure`.',
      }),
    ),
  },
  { ref: 'EventRecordFailure', description: 'An event update failure resource.' },
)

export type EventRecordFailure = Static<typeof EventRecordFailureSchema>

export const EventRecordRequestSchema = Type.Object(
  {
    currentTimeMillis: Type.Optional(
      Type.String({
        description:
          'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'The request ID used to identify this attempt to record events.',
      }),
    ),
    timePeriods: Type.Optional(
      Type.Array(EventPeriodUpdateSchema, {
        description: 'A list of the time period updates being made in this request.',
      }),
    ),
  },
  { ref: 'EventRecordRequest', description: 'An event period update resource.' },
)

export type EventRecordRequest = Static<typeof EventRecordRequestSchema>

export const PlayerEventSchema = Type.Object(
  {
    definitionId: Type.Optional(Type.String({ description: 'The ID of the event definition.' })),
    formattedNumEvents: Type.Optional(
      Type.String({
        description:
          'The current number of times this event has occurred, as a string. The formatting of this string depends on the configuration of your event in the Play Games Developer Console.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEvent`.',
      }),
    ),
    numEvents: Type.Optional(
      Type.String({ description: 'The current number of times this event has occurred.' }),
    ),
    playerId: Type.Optional(Type.String({ description: 'The ID of the player.' })),
  },
  { ref: 'PlayerEvent', description: 'An event status resource.' },
)

export type PlayerEvent = Static<typeof PlayerEventSchema>

export const EventUpdateResponseSchema = Type.Object(
  {
    batchFailures: Type.Optional(
      Type.Array(EventBatchRecordFailureSchema, {
        description: 'Any batch-wide failures which occurred applying updates.',
      }),
    ),
    eventFailures: Type.Optional(
      Type.Array(EventRecordFailureSchema, {
        description: 'Any failures updating a particular event.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventUpdateResponse`.',
      }),
    ),
    playerEvents: Type.Optional(
      Type.Array(PlayerEventSchema, { description: 'The current status of any updated events' }),
    ),
  },
  { ref: 'EventUpdateResponse', description: 'An event period update resource.' },
)

export type EventUpdateResponse = Static<typeof EventUpdateResponseSchema>

export const GetMultipleApplicationPlayerIdsResponseSchema = Type.Object(
  {
    playerIds: Type.Optional(
      Type.Array(ApplicationPlayerIdSchema, {
        description:
          'Output only. The requested applications along with the scoped ids for tha player, if that player has an id for the application. If not, the application is not included in the response.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GetMultipleApplicationPlayerIdsResponse',
    description: 'Response message for GetMultipleApplicationPlayerIds rpc.',
  },
)

export type GetMultipleApplicationPlayerIdsResponse = Static<
  typeof GetMultipleApplicationPlayerIdsResponseSchema
>

export const LeaderboardSchema = Type.Object(
  {
    iconUrl: Type.Optional(Type.String({ description: 'The icon for the leaderboard.' })),
    id: Type.Optional(Type.String({ description: 'The leaderboard ID.' })),
    isIconUrlDefault: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the icon image being returned is a default image, or is game-provided.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboard`.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the leaderboard.' })),
    order: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCORE_ORDER_UNSPECIFIED'),
          Type.Literal('LARGER_IS_BETTER'),
          Type.Literal('SMALLER_IS_BETTER'),
        ],
        { description: 'How scores are ordered.' },
      ),
    ),
  },
  { ref: 'Leaderboard', description: 'The Leaderboard resource.' },
)

export type Leaderboard = Static<typeof LeaderboardSchema>

export const PlayerLevelSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLevel`.',
      }),
    ),
    level: Type.Optional(Type.Integer({ description: 'The level for the user.' })),
    maxExperiencePoints: Type.Optional(
      Type.String({ description: 'The maximum experience points for this level.' }),
    ),
    minExperiencePoints: Type.Optional(
      Type.String({ description: 'The minimum experience points for this level.' }),
    ),
  },
  { ref: 'PlayerLevel', description: "1P/3P metadata about a user's level." },
)

export type PlayerLevel = Static<typeof PlayerLevelSchema>

export const PlayerExperienceInfoSchema = Type.Object(
  {
    currentExperiencePoints: Type.Optional(
      Type.String({ description: 'The current number of experience points for the player.' }),
    ),
    currentLevel: Type.Optional(PlayerLevelSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerExperienceInfo`.',
      }),
    ),
    lastLevelUpTimestampMillis: Type.Optional(
      Type.String({
        description:
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
      }),
    ),
    nextLevel: Type.Optional(PlayerLevelSchema),
  },
  { ref: 'PlayerExperienceInfo', description: "1P/3P metadata about the player's experience." },
)

export type PlayerExperienceInfo = Static<typeof PlayerExperienceInfoSchema>

export const ProfileSettingsSchema = Type.Object(
  {
    friendsListVisibility: Type.Optional(
      Type.Union([
        Type.Literal('FRIENDS_LIST_VISIBILITY_UNSPECIFIED'),
        Type.Literal('VISIBLE'),
        Type.Literal('REQUEST_REQUIRED'),
        Type.Literal('UNAVAILABLE'),
      ]),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#profileSettings`.',
      }),
    ),
    profileVisible: Type.Optional(
      Type.Boolean({
        description: "Whether the player's profile is visible to the currently signed in player.",
      }),
    ),
  },
  { ref: 'ProfileSettings', description: 'Profile settings' },
)

export type ProfileSettings = Static<typeof ProfileSettingsSchema>

export const PlayerSchema = Type.Object(
  {
    avatarImageUrl: Type.Optional(
      Type.String({ description: 'The base URL for the image that represents the player.' }),
    ),
    bannerUrlLandscape: Type.Optional(
      Type.String({ description: 'The url to the landscape mode player banner image.' }),
    ),
    bannerUrlPortrait: Type.Optional(
      Type.String({ description: 'The url to the portrait mode player banner image.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The name to display for the player.' })),
    experienceInfo: Type.Optional(PlayerExperienceInfoSchema),
    friendStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('FRIEND_STATUS_UNSPECIFIED'),
          Type.Literal('NO_RELATIONSHIP'),
          Type.Literal('FRIEND'),
        ],
        {
          description:
            'The friend status of the given player, relative to the requester. This is unset if the player is not sharing their friends list with the game.',
        },
      ),
    ),
    gamePlayerId: Type.Optional(
      Type.String({ description: 'Per-application unique player identifier.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#player`',
      }),
    ),
    name: Type.Optional(
      Type.Object(
        {
          familyName: Type.Optional(
            Type.String({
              description:
                'The family name of this player. In some places, this is known as the last name.',
            }),
          ),
          givenName: Type.Optional(
            Type.String({
              description:
                'The given name of this player. In some places, this is known as the first name.',
            }),
          ),
        },
        { description: 'A representation of the individual components of the name.' },
      ),
    ),
    originalPlayerId: Type.Optional(
      Type.String({
        description:
          'The player ID that was used for this player the first time they signed into the game in question. This is only populated for calls to player.get for the requesting player, only if the player ID has subsequently changed, and only to clients that support remapping player IDs.',
      }),
    ),
    playerId: Type.Optional(Type.String({ description: 'The ID of the player.' })),
    profileSettings: Type.Optional(ProfileSettingsSchema),
    title: Type.Optional(
      Type.String({ description: "The player's title rewarded for their game activities." }),
    ),
  },
  { ref: 'Player', description: 'A Player resource.' },
)

export type Player = Static<typeof PlayerSchema>

export const LeaderboardEntrySchema = Type.Object(
  {
    formattedScore: Type.Optional(
      Type.String({ description: 'The localized string for the numerical value of this score.' }),
    ),
    formattedScoreRank: Type.Optional(
      Type.String({
        description: 'The localized string for the rank of this score for this leaderboard.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardEntry`.',
      }),
    ),
    player: Type.Optional(PlayerSchema),
    scoreRank: Type.Optional(
      Type.String({ description: 'The rank of this score for this leaderboard.' }),
    ),
    scoreTag: Type.Optional(
      Type.String({
        description:
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    scoreValue: Type.Optional(Type.String({ description: 'The numerical value of this score.' })),
    timeSpan: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCORE_TIME_SPAN_UNSPECIFIED'),
          Type.Literal('ALL_TIME'),
          Type.Literal('WEEKLY'),
          Type.Literal('DAILY'),
        ],
        { description: 'The time span of this high score.' },
      ),
    ),
    writeTimestampMillis: Type.Optional(
      Type.String({
        description:
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
      }),
    ),
  },
  { ref: 'LeaderboardEntry', description: 'The Leaderboard Entry resource.' },
)

export type LeaderboardEntry = Static<typeof LeaderboardEntrySchema>

export const LeaderboardListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(LeaderboardSchema, { description: 'The leaderboards.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { ref: 'LeaderboardListResponse', description: 'A list of leaderboard objects.' },
)

export type LeaderboardListResponse = Static<typeof LeaderboardListResponseSchema>

export const LeaderboardScoreRankSchema = Type.Object(
  {
    formattedNumScores: Type.Optional(
      Type.String({ description: 'The number of scores in the leaderboard as a string.' }),
    ),
    formattedRank: Type.Optional(
      Type.String({ description: 'The rank in the leaderboard as a string.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScoreRank`.',
      }),
    ),
    numScores: Type.Optional(
      Type.String({ description: 'The number of scores in the leaderboard.' }),
    ),
    rank: Type.Optional(Type.String({ description: 'The rank in the leaderboard.' })),
  },
  { ref: 'LeaderboardScoreRank', description: 'A score rank in a leaderboard.' },
)

export type LeaderboardScoreRank = Static<typeof LeaderboardScoreRankSchema>

export const LeaderboardScoresSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(LeaderboardEntrySchema, { description: 'The scores in the leaderboard.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#leaderboardScores`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
    numScores: Type.Optional(
      Type.String({ description: 'The total number of scores in the leaderboard.' }),
    ),
    playerScore: Type.Optional(LeaderboardEntrySchema),
    prevPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the previous page of results.' }),
    ),
  },
  { ref: 'LeaderboardScores', description: 'A ListScores response.' },
)

export type LeaderboardScores = Static<typeof LeaderboardScoresSchema>

export const MetagameConfigSchema = Type.Object(
  {
    currentVersion: Type.Optional(
      Type.Integer({
        description:
          'Current version of the metagame configuration data. When this data is updated, the version number will be increased by one.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#metagameConfig`.',
      }),
    ),
    playerLevels: Type.Optional(
      Type.Array(PlayerLevelSchema, { description: 'The list of player levels.' }),
    ),
  },
  { ref: 'MetagameConfig', description: 'The metagame config resource' },
)

export type MetagameConfig = Static<typeof MetagameConfigSchema>

export const PlayerAchievementSchema = Type.Object(
  {
    achievementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('HIDDEN'),
          Type.Literal('REVEALED'),
          Type.Literal('UNLOCKED'),
        ],
        { description: 'The state of the achievement.' },
      ),
    ),
    currentSteps: Type.Optional(
      Type.Integer({ description: 'The current steps for an incremental achievement.' }),
    ),
    experiencePoints: Type.Optional(
      Type.String({
        description:
          'Experience points earned for the achievement. This field is absent for achievements that have not yet been unlocked and 0 for achievements that have been unlocked by testers but that are unpublished.',
      }),
    ),
    formattedCurrentStepsString: Type.Optional(
      Type.String({ description: 'The current steps for an incremental achievement as a string.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the achievement.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievement`.',
      }),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.String({
        description: "The timestamp of the last modification to this achievement's state.",
      }),
    ),
  },
  { ref: 'PlayerAchievement', description: 'An achievement object.' },
)

export type PlayerAchievement = Static<typeof PlayerAchievementSchema>

export const PlayerAchievementListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(PlayerAchievementSchema, { description: 'The achievements.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerAchievementListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { ref: 'PlayerAchievementListResponse', description: 'A list of achievement objects.' },
)

export type PlayerAchievementListResponse = Static<typeof PlayerAchievementListResponseSchema>

export const PlayerEventListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(PlayerEventSchema, { description: 'The player events.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerEventListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { ref: 'PlayerEventListResponse', description: 'A ListByPlayer response.' },
)

export type PlayerEventListResponse = Static<typeof PlayerEventListResponseSchema>

export const PlayerLeaderboardScoreSchema = Type.Object(
  {
    friendsRank: Type.Optional(LeaderboardScoreRankSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScore`.',
      }),
    ),
    leaderboard_id: Type.Optional(
      Type.String({ description: 'The ID of the leaderboard this score is in.' }),
    ),
    publicRank: Type.Optional(LeaderboardScoreRankSchema),
    scoreString: Type.Optional(Type.String({ description: 'The formatted value of this score.' })),
    scoreTag: Type.Optional(
      Type.String({
        description:
          'Additional information about the score. Values must contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    scoreValue: Type.Optional(Type.String({ description: 'The numerical value of this score.' })),
    socialRank: Type.Optional(LeaderboardScoreRankSchema),
    timeSpan: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCORE_TIME_SPAN_UNSPECIFIED'),
          Type.Literal('ALL_TIME'),
          Type.Literal('WEEKLY'),
          Type.Literal('DAILY'),
        ],
        { description: 'The time span of this score.' },
      ),
    ),
    writeTimestamp: Type.Optional(
      Type.String({
        description:
          'The timestamp at which this score was recorded, in milliseconds since the epoch in UTC.',
      }),
    ),
  },
  { ref: 'PlayerLeaderboardScore', description: 'A player leaderboard score object.' },
)

export type PlayerLeaderboardScore = Static<typeof PlayerLeaderboardScoreSchema>

export const PlayerLeaderboardScoreListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(PlayerLeaderboardScoreSchema, { description: 'The leaderboard scores.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerLeaderboardScoreListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
    player: Type.Optional(PlayerSchema),
  },
  {
    ref: 'PlayerLeaderboardScoreListResponse',
    description: 'A list of player leaderboard scores.',
  },
)

export type PlayerLeaderboardScoreListResponse = Static<
  typeof PlayerLeaderboardScoreListResponseSchema
>

export const PlayerListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(PlayerSchema, { description: 'The players.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token corresponding to the next page of results.' }),
    ),
  },
  { ref: 'PlayerListResponse', description: 'A third party player list response.' },
)

export type PlayerListResponse = Static<typeof PlayerListResponseSchema>

export const PlayerScoreSchema = Type.Object(
  {
    formattedScore: Type.Optional(
      Type.String({ description: 'The formatted score for this player score.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScore`.',
      }),
    ),
    score: Type.Optional(
      Type.String({ description: 'The numerical value for this player score.' }),
    ),
    scoreTag: Type.Optional(
      Type.String({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    timeSpan: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCORE_TIME_SPAN_UNSPECIFIED'),
          Type.Literal('ALL_TIME'),
          Type.Literal('WEEKLY'),
          Type.Literal('DAILY'),
        ],
        { description: 'The time span for this player score.' },
      ),
    ),
  },
  { ref: 'PlayerScore', description: 'A player score.' },
)

export type PlayerScore = Static<typeof PlayerScoreSchema>

export const PlayerScoreResponseSchema = Type.Object(
  {
    beatenScoreTimeSpans: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SCORE_TIME_SPAN_UNSPECIFIED'),
          Type.Literal('ALL_TIME'),
          Type.Literal('WEEKLY'),
          Type.Literal('DAILY'),
        ]),
        {
          description:
            'The time spans where the submitted score is better than the existing score for that time span.',
        },
      ),
    ),
    formattedScore: Type.Optional(
      Type.String({ description: 'The formatted value of the submitted score.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreResponse`.',
      }),
    ),
    leaderboardId: Type.Optional(
      Type.String({ description: 'The leaderboard ID that this score was submitted to.' }),
    ),
    scoreTag: Type.Optional(
      Type.String({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    unbeatenScores: Type.Optional(
      Type.Array(PlayerScoreSchema, {
        description:
          "The scores in time spans that have not been beaten. As an example, the submitted score may be better than the player's `DAILY` score, but not better than the player's scores for the `WEEKLY` or `ALL_TIME` time spans.",
      }),
    ),
  },
  { ref: 'PlayerScoreResponse', description: 'A list of leaderboard entry resources.' },
)

export type PlayerScoreResponse = Static<typeof PlayerScoreResponseSchema>

export const PlayerScoreListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreListResponse`.',
      }),
    ),
    submittedScores: Type.Optional(
      Type.Array(PlayerScoreResponseSchema, { description: 'The score submissions statuses.' }),
    ),
  },
  { ref: 'PlayerScoreListResponse', description: 'A list of score submission statuses.' },
)

export type PlayerScoreListResponse = Static<typeof PlayerScoreListResponseSchema>

export const ScoreSubmissionSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#scoreSubmission`.',
      }),
    ),
    leaderboardId: Type.Optional(
      Type.String({ description: 'The leaderboard this score is being submitted to.' }),
    ),
    score: Type.Optional(Type.String({ description: 'The new score being submitted.' })),
    scoreTag: Type.Optional(
      Type.String({
        description:
          'Additional information about this score. Values will contain no more than 64 URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'Signature Values will contain URI-safe characters as defined by section 2.3 of RFC 3986.',
      }),
    ),
  },
  { ref: 'ScoreSubmission', description: 'A request to submit a score to leaderboards.' },
)

export type ScoreSubmission = Static<typeof ScoreSubmissionSchema>

export const PlayerScoreSubmissionListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
      }),
    ),
    scores: Type.Optional(
      Type.Array(ScoreSubmissionSchema, { description: 'The score submissions.' }),
    ),
  },
  { ref: 'PlayerScoreSubmissionList', description: 'A list of score submission requests.' },
)

export type PlayerScoreSubmissionList = Static<typeof PlayerScoreSubmissionListSchema>

export const RevisionCheckResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'The version of the API this client revision should use when calling API methods.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#revisionCheckResponse`.',
      }),
    ),
    revisionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVISION_STATUS_UNSPECIFIED'),
          Type.Literal('OK'),
          Type.Literal('DEPRECATED'),
          Type.Literal('INVALID'),
        ],
        { description: 'The result of the revision check.' },
      ),
    ),
  },
  { ref: 'RevisionCheckResponse', description: 'A third party checking a revision response.' },
)

export type RevisionCheckResponse = Static<typeof RevisionCheckResponseSchema>

export const ScopedPlayerIdsSchema = Type.Object(
  {
    developerPlayerKey: Type.Optional(
      Type.String({
        description:
          'Identifier of the player across all games of the given developer. Every player has the same developer_player_key in all games of one developer. Developer player key changes for the game if the game is transferred to another developer. Note that game_player_id will stay unchanged.',
      }),
    ),
    gamePlayerId: Type.Optional(
      Type.String({
        description:
          'Game-scoped player identifier. This is the same id that is returned in GetPlayer game_player_id field.',
      }),
    ),
  },
  { ref: 'ScopedPlayerIds', description: 'Scoped player identifiers.' },
)

export type ScopedPlayerIds = Static<typeof ScopedPlayerIdsSchema>

export const SnapshotImageSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'The height of the image.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotImage`.',
      }),
    ),
    mime_type: Type.Optional(Type.String({ description: 'The MIME type of the image.' })),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the image. This URL may be invalidated at any time and should not be cached.',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'The width of the image.' })),
  },
  { ref: 'SnapshotImage', description: 'An image of a snapshot.' },
)

export type SnapshotImage = Static<typeof SnapshotImageSchema>

export const SnapshotSchema = Type.Object(
  {
    coverImage: Type.Optional(SnapshotImageSchema),
    description: Type.Optional(Type.String({ description: 'The description of this snapshot.' })),
    driveId: Type.Optional(
      Type.String({
        description:
          'The ID of the file underlying this snapshot in the Drive API. Only present if the snapshot is a view on a Drive file and the file is owned by the caller.',
      }),
    ),
    durationMillis: Type.Optional(
      Type.String({ description: 'The duration associated with this snapshot, in millis.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the snapshot.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshot`.',
      }),
    ),
    lastModifiedMillis: Type.Optional(
      Type.String({
        description:
          'The timestamp (in millis since Unix epoch) of the last modification to this snapshot.',
      }),
    ),
    progressValue: Type.Optional(
      Type.String({
        description:
          'The progress value (64-bit integer set by developer) associated with this snapshot.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of this snapshot.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('SNAPSHOT_TYPE_UNSPECIFIED'), Type.Literal('SAVE_GAME')], {
        description: 'The type of this snapshot.',
      }),
    ),
    uniqueName: Type.Optional(
      Type.String({ description: 'The unique name provided when the snapshot was created.' }),
    ),
  },
  { ref: 'Snapshot', description: 'An snapshot object.' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const SnapshotListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(SnapshotSchema, { description: 'The snapshots.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#snapshotListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token corresponding to the next page of results. If there are no more results, the token is omitted.',
      }),
    ),
  },
  { ref: 'SnapshotListResponse', description: 'A third party list snapshots response.' },
)

export type SnapshotListResponse = Static<typeof SnapshotListResponseSchema>

export const StatsResponseSchema = Type.Object(
  {
    avg_session_length_minutes: Type.Optional(
      Type.Number({
        description:
          'Average session length in minutes of the player. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
      }),
    ),
    churn_probability: Type.Optional(
      Type.Number({
        description:
          'The probability of the player not returning to play the game in the next day. E.g., 0, 0.1, 0.5, ..., 1.0. Not populated if there is not enough information.',
      }),
    ),
    days_since_last_played: Type.Optional(
      Type.Integer({
        description:
          'Number of days since the player last played this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      }),
    ),
    high_spender_probability: Type.Optional(
      Type.Number({
        description:
          'The probability of the player going to spend beyond a threshold amount of money. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#statsResponse`.',
      }),
    ),
    num_purchases: Type.Optional(
      Type.Integer({
        description:
          'Number of in-app purchases made by the player in this game. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      }),
    ),
    num_sessions: Type.Optional(
      Type.Integer({
        description:
          'The approximate number of sessions of the player within the last 28 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 1, 5, 10, ... . Not populated if there is not enough information.',
      }),
    ),
    num_sessions_percentile: Type.Optional(
      Type.Number({
        description:
          'The approximation of the sessions percentile of the player within the last 30 days, where a session begins when the player is connected to Play Games Services and ends when they are disconnected. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
      }),
    ),
    spend_percentile: Type.Optional(
      Type.Number({
        description:
          'The approximate spend percentile of the player in this game. E.g., 0, 0.25, 0.5, 0.75. Not populated if there is not enough information.',
      }),
    ),
    spend_probability: Type.Optional(
      Type.Number({
        description:
          'The probability of the player going to spend the game in the next seven days. E.g., 0, 0.25, 0.50, 0.75. Not populated if there is not enough information.',
      }),
    ),
    total_spend_next_28_days: Type.Optional(
      Type.Number({
        description:
          'The predicted amount of money that the player going to spend in the next 28 days. E.g., 1, 30, 60, ... . Not populated if there is not enough information.',
      }),
    ),
  },
  { ref: 'StatsResponse', description: 'A third party stats resource.' },
)

export type StatsResponse = Static<typeof StatsResponseSchema>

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
