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

export const AchievementResetResponseSchema = Type.Object(
  {
    currentState: Type.Optional(
      Type.String({
        description:
          'The current state of the achievement. This is the same as the initial state of the achievement. Possible values are: - "`HIDDEN`"- Achievement is hidden. - "`REVEALED`" - Achievement is revealed. - "`UNLOCKED`" - Achievement is unlocked. ',
      }),
    ),
    definitionId: Type.Optional(
      Type.String({
        description: 'The ID of an achievement for which player state has been updated.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetResponse`.',
      }),
    ),
    updateOccurred: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate if the requested update actually occurred.' }),
    ),
  },
  { ref: 'AchievementResetResponse', description: 'An achievement reset response.' },
)

export type AchievementResetResponse = Static<typeof AchievementResetResponseSchema>

export const AchievementResetAllResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetAllResponse`.',
      }),
    ),
    results: Type.Optional(
      Type.Array(AchievementResetResponseSchema, { description: 'The achievement reset results.' }),
    ),
  },
  { ref: 'AchievementResetAllResponse', description: 'Achievement reset all response.' },
)

export type AchievementResetAllResponse = Static<typeof AchievementResetAllResponseSchema>

export const AchievementResetMultipleForAllRequestSchema = Type.Object(
  {
    achievement_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of achievements to reset.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
      }),
    ),
  },
  { ref: 'AchievementResetMultipleForAllRequest' },
)

export type AchievementResetMultipleForAllRequest = Static<
  typeof AchievementResetMultipleForAllRequestSchema
>

export const EventsResetMultipleForAllRequestSchema = Type.Object(
  {
    event_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of events to reset.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
      }),
    ),
  },
  { ref: 'EventsResetMultipleForAllRequest', description: 'Multiple events reset all request.' },
)

export type EventsResetMultipleForAllRequest = Static<typeof EventsResetMultipleForAllRequestSchema>

export const GamesPlayerLevelResourceSchema = Type.Object(
  {
    level: Type.Optional(Type.Integer({ description: 'The level for the user.' })),
    maxExperiencePoints: Type.Optional(
      Type.String({ description: 'The maximum experience points for this level.' }),
    ),
    minExperiencePoints: Type.Optional(
      Type.String({ description: 'The minimum experience points for this level.' }),
    ),
  },
  { ref: 'GamesPlayerLevelResource', description: "1P/3P metadata about a user's level." },
)

export type GamesPlayerLevelResource = Static<typeof GamesPlayerLevelResourceSchema>

export const GamesPlayerExperienceInfoResourceSchema = Type.Object(
  {
    currentExperiencePoints: Type.Optional(
      Type.String({ description: 'The current number of experience points for the player.' }),
    ),
    currentLevel: Type.Optional(GamesPlayerLevelResourceSchema),
    lastLevelUpTimestampMillis: Type.Optional(
      Type.String({
        description:
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
      }),
    ),
    nextLevel: Type.Optional(GamesPlayerLevelResourceSchema),
  },
  {
    ref: 'GamesPlayerExperienceInfoResource',
    description: "1P/3P metadata about the player's experience.",
  },
)

export type GamesPlayerExperienceInfoResource = Static<
  typeof GamesPlayerExperienceInfoResourceSchema
>

export const ProfileSettingsSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#profileSettings`.',
      }),
    ),
    profileVisible: Type.Optional(Type.Boolean()),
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
    experienceInfo: Type.Optional(GamesPlayerExperienceInfoResourceSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#player`.',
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
        {
          description:
            "An object representation of the individual components of the player's name. For some players, these fields may not be present.",
        },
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

export const HiddenPlayerSchema = Type.Object(
  {
    hiddenTimeMillis: Type.Optional(
      Type.String({ description: 'Output only. The time this player was hidden.', readOnly: true }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Output only. Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayer`.',
        readOnly: true,
      }),
    ),
    player: Type.Optional(PlayerSchema),
  },
  { ref: 'HiddenPlayer', description: 'The HiddenPlayer resource.' },
)

export type HiddenPlayer = Static<typeof HiddenPlayerSchema>

export const HiddenPlayerListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(HiddenPlayerSchema, { description: 'The players.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayerList`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { ref: 'HiddenPlayerList', description: 'A list of hidden players.' },
)

export type HiddenPlayerList = Static<typeof HiddenPlayerListSchema>

export const PlayerScoreResetResponseSchema = Type.Object(
  {
    definitionId: Type.Optional(
      Type.String({
        description: 'The ID of an leaderboard for which player state has been updated.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetResponse`.',
      }),
    ),
    resetScoreTimeSpans: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The time spans of the updated score. Possible values are: - "`ALL_TIME`" - The score is an all-time score. - "`WEEKLY`" - The score is a weekly score. - "`DAILY`" - The score is a daily score. ',
      }),
    ),
  },
  { ref: 'PlayerScoreResetResponse', description: 'A list of reset leaderboard entry resources.' },
)

export type PlayerScoreResetResponse = Static<typeof PlayerScoreResetResponseSchema>

export const PlayerScoreResetAllResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetAllResponse`.',
      }),
    ),
    results: Type.Optional(
      Type.Array(PlayerScoreResetResponseSchema, { description: 'The leaderboard reset results.' }),
    ),
  },
  { ref: 'PlayerScoreResetAllResponse', description: 'A list of leaderboard reset resources.' },
)

export type PlayerScoreResetAllResponse = Static<typeof PlayerScoreResetAllResponseSchema>

export const ScoresResetMultipleForAllRequestSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
      }),
    ),
    leaderboard_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of leaderboards to reset.' }),
    ),
  },
  { ref: 'ScoresResetMultipleForAllRequest' },
)

export type ScoresResetMultipleForAllRequest = Static<typeof ScoresResetMultipleForAllRequestSchema>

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
        'https://www.googleapis.com/auth/games':
          'Create, edit, and delete your Google Play Games activity',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
