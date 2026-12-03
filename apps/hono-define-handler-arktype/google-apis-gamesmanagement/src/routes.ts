import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AchievementResetResponseSchema = type({
  'currentState?': type('string').describe(
    'The current state of the achievement. This is the same as the initial state of the achievement. Possible values are: - "`HIDDEN`"- Achievement is hidden. - "`REVEALED`" - Achievement is revealed. - "`UNLOCKED`" - Achievement is unlocked. ',
  ),
  'definitionId?': type('string').describe(
    'The ID of an achievement for which player state has been updated.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetResponse`.',
  ),
  'updateOccurred?': type('boolean').describe(
    'Flag to indicate if the requested update actually occurred.',
  ),
}).describe('An achievement reset response.')

export type AchievementResetResponse = typeof AchievementResetResponseSchema.infer

export const AchievementResetAllResponseSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetAllResponse`.',
  ),
  'results?': type(AchievementResetResponseSchema)
    .array()
    .describe('The achievement reset results.'),
}).describe('Achievement reset all response.')

export type AchievementResetAllResponse = typeof AchievementResetAllResponseSchema.infer

export const AchievementResetMultipleForAllRequestSchema = type({
  'achievement_ids?': type('string[]').describe('The IDs of achievements to reset.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
  ),
})

export type AchievementResetMultipleForAllRequest =
  typeof AchievementResetMultipleForAllRequestSchema.infer

export const EventsResetMultipleForAllRequestSchema = type({
  'event_ids?': type('string[]').describe('The IDs of events to reset.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
  ),
}).describe('Multiple events reset all request.')

export type EventsResetMultipleForAllRequest = typeof EventsResetMultipleForAllRequestSchema.infer

export const GamesPlayerLevelResourceSchema = type({
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level for the user.',
  ),
  'maxExperiencePoints?': type('string').describe('The maximum experience points for this level.'),
  'minExperiencePoints?': type('string').describe('The minimum experience points for this level.'),
}).describe("1P/3P metadata about a user's level.")

export type GamesPlayerLevelResource = typeof GamesPlayerLevelResourceSchema.infer

export const GamesPlayerExperienceInfoResourceSchema = type({
  'currentExperiencePoints?': type('string').describe(
    'The current number of experience points for the player.',
  ),
  'currentLevel?': GamesPlayerLevelResourceSchema.describe('The current level of the player.'),
  'lastLevelUpTimestampMillis?': type('string').describe(
    'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
  ),
  'nextLevel?': GamesPlayerLevelResourceSchema.describe(
    'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
  ),
}).describe("1P/3P metadata about the player's experience.")

export type GamesPlayerExperienceInfoResource = typeof GamesPlayerExperienceInfoResourceSchema.infer

export const ProfileSettingsSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#profileSettings`.',
  ),
  'profileVisible?': 'boolean',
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
  'experienceInfo?': GamesPlayerExperienceInfoResourceSchema.describe(
    'An object to represent Play Game experience information for the player.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#player`.',
  ),
  'name?': type({
    'familyName?': type('string').describe(
      'The family name of this player. In some places, this is known as the last name.',
    ),
    'givenName?': type('string').describe(
      'The given name of this player. In some places, this is known as the first name.',
    ),
  }).describe(
    "An object representation of the individual components of the player's name. For some players, these fields may not be present.",
  ),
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

export const HiddenPlayerSchema = type({
  'hiddenTimeMillis?': type('string').describe('Output only. The time this player was hidden.'),
  'kind?': type('string').describe(
    'Output only. Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayer`.',
  ),
  'player?': PlayerSchema.describe('Output only. The player information.'),
}).describe('The HiddenPlayer resource.')

export type HiddenPlayer = typeof HiddenPlayerSchema.infer

export const HiddenPlayerListSchema = type({
  'items?': type(HiddenPlayerSchema).array().describe('The players.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayerList`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
}).describe('A list of hidden players.')

export type HiddenPlayerList = typeof HiddenPlayerListSchema.infer

export const PlayerScoreResetResponseSchema = type({
  'definitionId?': type('string').describe(
    'The ID of an leaderboard for which player state has been updated.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetResponse`.',
  ),
  'resetScoreTimeSpans?': type('string[]').describe(
    'The time spans of the updated score. Possible values are: - "`ALL_TIME`" - The score is an all-time score. - "`WEEKLY`" - The score is a weekly score. - "`DAILY`" - The score is a daily score. ',
  ),
}).describe('A list of reset leaderboard entry resources.')

export type PlayerScoreResetResponse = typeof PlayerScoreResetResponseSchema.infer

export const PlayerScoreResetAllResponseSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetAllResponse`.',
  ),
  'results?': type(PlayerScoreResetResponseSchema)
    .array()
    .describe('The leaderboard reset results.'),
}).describe('A list of leaderboard reset resources.')

export type PlayerScoreResetAllResponse = typeof PlayerScoreResetAllResponseSchema.infer

export const ScoresResetMultipleForAllRequestSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
  ),
  'leaderboard_ids?': type('string[]').describe('The IDs of leaderboards to reset.'),
})

export type ScoresResetMultipleForAllRequest = typeof ScoresResetMultipleForAllRequestSchema.infer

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

export const postGamesV1managementAchievementsResetHandler = defineHandler({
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
  response: { '~standard': AchievementResetAllResponseSchema['~standard'] },
})

export const postGamesV1managementAchievementsResetAllForAllPlayersHandler = defineHandler({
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

export const postGamesV1managementAchievementsResetMultipleForAllPlayersHandler = defineHandler({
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
  json: { '~standard': AchievementResetMultipleForAllRequestSchema['~standard'] },
})

export const postGamesV1managementAchievementsAchievementIdResetHandler = defineHandler({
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
  response: { '~standard': AchievementResetResponseSchema['~standard'] },
})

export const postGamesV1managementAchievementsAchievementIdResetForAllPlayersHandler =
  defineHandler({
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
  })

export const getGamesV1managementApplicationsApplicationIdPlayersHiddenHandler = defineHandler({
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': HiddenPlayerListSchema['~standard'] },
})

export const postGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler =
  defineHandler({
    param: { '~standard': type({ applicationId: 'string', playerId: 'string' })['~standard'] },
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

export const deleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler =
  defineHandler({
    param: { '~standard': type({ applicationId: 'string', playerId: 'string' })['~standard'] },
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

export const postGamesV1managementEventsResetHandler = defineHandler({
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

export const postGamesV1managementEventsResetAllForAllPlayersHandler = defineHandler({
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

export const postGamesV1managementEventsResetMultipleForAllPlayersHandler = defineHandler({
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
  json: { '~standard': EventsResetMultipleForAllRequestSchema['~standard'] },
})

export const postGamesV1managementEventsEventIdResetHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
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

export const postGamesV1managementEventsEventIdResetForAllPlayersHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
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

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': PlayerScoreResetResponseSchema['~standard'] },
})

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersHandler =
  defineHandler({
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
      })['~standard'],
    },
  })

export const postGamesV1managementScoresResetHandler = defineHandler({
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
  response: { '~standard': PlayerScoreResetAllResponseSchema['~standard'] },
})

export const postGamesV1managementScoresResetAllForAllPlayersHandler = defineHandler({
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

export const postGamesV1managementScoresResetMultipleForAllPlayersHandler = defineHandler({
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
  json: { '~standard': ScoresResetMultipleForAllRequestSchema['~standard'] },
})
