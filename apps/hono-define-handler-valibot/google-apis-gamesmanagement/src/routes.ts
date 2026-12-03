import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AchievementResetResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentState: v.pipe(
        v.string(),
        v.description(
          'The current state of the achievement. This is the same as the initial state of the achievement. Possible values are: - "`HIDDEN`"- Achievement is hidden. - "`REVEALED`" - Achievement is revealed. - "`UNLOCKED`" - Achievement is unlocked. ',
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.description('The ID of an achievement for which player state has been updated.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetResponse`.',
        ),
      ),
      updateOccurred: v.pipe(
        v.boolean(),
        v.description('Flag to indicate if the requested update actually occurred.'),
      ),
    }),
  ),
  v.description('An achievement reset response.'),
)

export type AchievementResetResponse = v.InferOutput<typeof AchievementResetResponseSchema>

export const AchievementResetAllResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetAllResponse`.',
        ),
      ),
      results: v.pipe(
        v.array(AchievementResetResponseSchema),
        v.description('The achievement reset results.'),
      ),
    }),
  ),
  v.description('Achievement reset all response.'),
)

export type AchievementResetAllResponse = v.InferOutput<typeof AchievementResetAllResponseSchema>

export const AchievementResetMultipleForAllRequestSchema = v.partial(
  v.object({
    achievement_ids: v.pipe(
      v.array(v.string()),
      v.description('The IDs of achievements to reset.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
      ),
    ),
  }),
)

export type AchievementResetMultipleForAllRequest = v.InferOutput<
  typeof AchievementResetMultipleForAllRequestSchema
>

export const EventsResetMultipleForAllRequestSchema = v.pipe(
  v.partial(
    v.object({
      event_ids: v.pipe(v.array(v.string()), v.description('The IDs of events to reset.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
        ),
      ),
    }),
  ),
  v.description('Multiple events reset all request.'),
)

export type EventsResetMultipleForAllRequest = v.InferOutput<
  typeof EventsResetMultipleForAllRequestSchema
>

export const GamesPlayerLevelResourceSchema = v.pipe(
  v.partial(
    v.object({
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

export type GamesPlayerLevelResource = v.InferOutput<typeof GamesPlayerLevelResourceSchema>

export const GamesPlayerExperienceInfoResourceSchema = v.pipe(
  v.partial(
    v.object({
      currentExperiencePoints: v.pipe(
        v.string(),
        v.description('The current number of experience points for the player.'),
      ),
      currentLevel: v.pipe(
        GamesPlayerLevelResourceSchema,
        v.description('The current level of the player.'),
      ),
      lastLevelUpTimestampMillis: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
        ),
      ),
      nextLevel: v.pipe(
        GamesPlayerLevelResourceSchema,
        v.description(
          'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
        ),
      ),
    }),
  ),
  v.description("1P/3P metadata about the player's experience."),
)

export type GamesPlayerExperienceInfoResource = v.InferOutput<
  typeof GamesPlayerExperienceInfoResourceSchema
>

export const ProfileSettingsSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#profileSettings`.',
        ),
      ),
      profileVisible: v.boolean(),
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
        GamesPlayerExperienceInfoResourceSchema,
        v.description('An object to represent Play Game experience information for the player.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#player`.',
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
        v.description(
          "An object representation of the individual components of the player's name. For some players, these fields may not be present.",
        ),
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

export const HiddenPlayerSchema = v.pipe(
  v.partial(
    v.object({
      hiddenTimeMillis: v.pipe(
        v.string(),
        v.description('Output only. The time this player was hidden.'),
        v.metadata({ readOnly: true }),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Output only. Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayer`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      player: v.pipe(
        PlayerSchema,
        v.description('Output only. The player information.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The HiddenPlayer resource.'),
)

export type HiddenPlayer = v.InferOutput<typeof HiddenPlayerSchema>

export const HiddenPlayerListSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(HiddenPlayerSchema), v.description('The players.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayerList`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
    }),
  ),
  v.description('A list of hidden players.'),
)

export type HiddenPlayerList = v.InferOutput<typeof HiddenPlayerListSchema>

export const PlayerScoreResetResponseSchema = v.pipe(
  v.partial(
    v.object({
      definitionId: v.pipe(
        v.string(),
        v.description('The ID of an leaderboard for which player state has been updated.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetResponse`.',
        ),
      ),
      resetScoreTimeSpans: v.pipe(
        v.array(v.string()),
        v.description(
          'The time spans of the updated score. Possible values are: - "`ALL_TIME`" - The score is an all-time score. - "`WEEKLY`" - The score is a weekly score. - "`DAILY`" - The score is a daily score. ',
        ),
      ),
    }),
  ),
  v.description('A list of reset leaderboard entry resources.'),
)

export type PlayerScoreResetResponse = v.InferOutput<typeof PlayerScoreResetResponseSchema>

export const PlayerScoreResetAllResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetAllResponse`.',
        ),
      ),
      results: v.pipe(
        v.array(PlayerScoreResetResponseSchema),
        v.description('The leaderboard reset results.'),
      ),
    }),
  ),
  v.description('A list of leaderboard reset resources.'),
)

export type PlayerScoreResetAllResponse = v.InferOutput<typeof PlayerScoreResetAllResponseSchema>

export const ScoresResetMultipleForAllRequestSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
      ),
    ),
    leaderboard_ids: v.pipe(
      v.array(v.string()),
      v.description('The IDs of leaderboards to reset.'),
    ),
  }),
)

export type ScoresResetMultipleForAllRequest = v.InferOutput<
  typeof ScoresResetMultipleForAllRequestSchema
>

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
  response: AchievementResetAllResponseSchema,
})

export const postGamesV1managementAchievementsResetAllForAllPlayersHandler = defineHandler({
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

export const postGamesV1managementAchievementsResetMultipleForAllPlayersHandler = defineHandler({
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
  json: AchievementResetMultipleForAllRequestSchema,
})

export const postGamesV1managementAchievementsAchievementIdResetHandler = defineHandler({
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
  response: AchievementResetResponseSchema,
})

export const postGamesV1managementAchievementsAchievementIdResetForAllPlayersHandler =
  defineHandler({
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
  })

export const getGamesV1managementApplicationsApplicationIdPlayersHiddenHandler = defineHandler({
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
  response: HiddenPlayerListSchema,
})

export const postGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler =
  defineHandler({
    param: v.object({ applicationId: v.string(), playerId: v.string() }),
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

export const deleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler =
  defineHandler({
    param: v.object({ applicationId: v.string(), playerId: v.string() }),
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

export const postGamesV1managementEventsResetHandler = defineHandler({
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

export const postGamesV1managementEventsResetAllForAllPlayersHandler = defineHandler({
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

export const postGamesV1managementEventsResetMultipleForAllPlayersHandler = defineHandler({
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
  json: EventsResetMultipleForAllRequestSchema,
})

export const postGamesV1managementEventsEventIdResetHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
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

export const postGamesV1managementEventsEventIdResetForAllPlayersHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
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

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetHandler = defineHandler({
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
    }),
  ),
  response: PlayerScoreResetResponseSchema,
})

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersHandler =
  defineHandler({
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
      }),
    ),
  })

export const postGamesV1managementScoresResetHandler = defineHandler({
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
  response: PlayerScoreResetAllResponseSchema,
})

export const postGamesV1managementScoresResetAllForAllPlayersHandler = defineHandler({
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

export const postGamesV1managementScoresResetMultipleForAllPlayersHandler = defineHandler({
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
  json: ScoresResetMultipleForAllRequestSchema,
})
