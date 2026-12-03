import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AchievementResetResponseSchema = Schema.Struct({
  currentState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current state of the achievement. This is the same as the initial state of the achievement. Possible values are: - "`HIDDEN`"- Achievement is hidden. - "`REVEALED`" - Achievement is revealed. - "`UNLOCKED`" - Achievement is unlocked. ',
    }),
  ),
  definitionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of an achievement for which player state has been updated.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetResponse`.',
    }),
  ),
  updateOccurred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate if the requested update actually occurred.',
    }),
  ),
})
  .annotate({ description: 'An achievement reset response.' })
  .annotate({ identifier: 'AchievementResetResponse' })

export type AchievementResetResponse = Schema.Schema.Type<typeof AchievementResetResponseSchema>

export const AchievementResetAllResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetAllResponse`.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(AchievementResetResponseSchema).annotate({
      description: 'The achievement reset results.',
    }),
  ),
})
  .annotate({ description: 'Achievement reset all response.' })
  .annotate({ identifier: 'AchievementResetAllResponse' })

export type AchievementResetAllResponse = Schema.Schema.Type<
  typeof AchievementResetAllResponseSchema
>

export const AchievementResetMultipleForAllRequestSchema = Schema.Struct({
  achievement_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The IDs of achievements to reset.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
    }),
  ),
}).annotate({ identifier: 'AchievementResetMultipleForAllRequest' })

export type AchievementResetMultipleForAllRequest = Schema.Schema.Type<
  typeof AchievementResetMultipleForAllRequestSchema
>

export const EventsResetMultipleForAllRequestSchema = Schema.Struct({
  event_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The IDs of events to reset.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
    }),
  ),
})
  .annotate({ description: 'Multiple events reset all request.' })
  .annotate({ identifier: 'EventsResetMultipleForAllRequest' })

export type EventsResetMultipleForAllRequest = Schema.Schema.Type<
  typeof EventsResetMultipleForAllRequestSchema
>

export const GamesPlayerLevelResourceSchema = Schema.Struct({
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
  .annotate({ identifier: 'GamesPlayerLevelResource' })

export type GamesPlayerLevelResource = Schema.Schema.Type<typeof GamesPlayerLevelResourceSchema>

export const GamesPlayerExperienceInfoResourceSchema = Schema.Struct({
  currentExperiencePoints: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current number of experience points for the player.',
    }),
  ),
  currentLevel: Schema.optionalKey(
    GamesPlayerLevelResourceSchema.annotate({ description: 'The current level of the player.' }),
  ),
  lastLevelUpTimestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
    }),
  ),
  nextLevel: Schema.optionalKey(
    GamesPlayerLevelResourceSchema.annotate({
      description:
        'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
    }),
  ),
})
  .annotate({ description: "1P/3P metadata about the player's experience." })
  .annotate({ identifier: 'GamesPlayerExperienceInfoResource' })

export type GamesPlayerExperienceInfoResource = Schema.Schema.Type<
  typeof GamesPlayerExperienceInfoResourceSchema
>

export const ProfileSettingsSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#profileSettings`.',
    }),
  ),
  profileVisible: Schema.optionalKey(Schema.Boolean),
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
    GamesPlayerExperienceInfoResourceSchema.annotate({
      description: 'An object to represent Play Game experience information for the player.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#player`.',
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
    }).annotate({
      description:
        "An object representation of the individual components of the player's name. For some players, these fields may not be present.",
    }),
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

export const HiddenPlayerSchema = Schema.Struct({
  hiddenTimeMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this player was hidden.',
      readOnly: true,
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayer`.',
      readOnly: true,
    }),
  ),
  player: Schema.optionalKey(
    PlayerSchema.annotate({ description: 'Output only. The player information.', readOnly: true }),
  ),
})
  .annotate({ description: 'The HiddenPlayer resource.' })
  .annotate({ identifier: 'HiddenPlayer' })

export type HiddenPlayer = Schema.Schema.Type<typeof HiddenPlayerSchema>

export const HiddenPlayerListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(HiddenPlayerSchema).annotate({ description: 'The players.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayerList`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
})
  .annotate({ description: 'A list of hidden players.' })
  .annotate({ identifier: 'HiddenPlayerList' })

export type HiddenPlayerList = Schema.Schema.Type<typeof HiddenPlayerListSchema>

export const PlayerScoreResetResponseSchema = Schema.Struct({
  definitionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of an leaderboard for which player state has been updated.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetResponse`.',
    }),
  ),
  resetScoreTimeSpans: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The time spans of the updated score. Possible values are: - "`ALL_TIME`" - The score is an all-time score. - "`WEEKLY`" - The score is a weekly score. - "`DAILY`" - The score is a daily score. ',
    }),
  ),
})
  .annotate({ description: 'A list of reset leaderboard entry resources.' })
  .annotate({ identifier: 'PlayerScoreResetResponse' })

export type PlayerScoreResetResponse = Schema.Schema.Type<typeof PlayerScoreResetResponseSchema>

export const PlayerScoreResetAllResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetAllResponse`.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(PlayerScoreResetResponseSchema).annotate({
      description: 'The leaderboard reset results.',
    }),
  ),
})
  .annotate({ description: 'A list of leaderboard reset resources.' })
  .annotate({ identifier: 'PlayerScoreResetAllResponse' })

export type PlayerScoreResetAllResponse = Schema.Schema.Type<
  typeof PlayerScoreResetAllResponseSchema
>

export const ScoresResetMultipleForAllRequestSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
    }),
  ),
  leaderboard_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The IDs of leaderboards to reset.' }),
  ),
}).annotate({ identifier: 'ScoresResetMultipleForAllRequest' })

export type ScoresResetMultipleForAllRequest = Schema.Schema.Type<
  typeof ScoresResetMultipleForAllRequestSchema
>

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
