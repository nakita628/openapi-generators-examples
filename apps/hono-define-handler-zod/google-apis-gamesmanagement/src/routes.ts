import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AchievementResetResponseSchema = z
  .object({
    currentState: z
      .string()
      .meta({
        description:
          'The current state of the achievement. This is the same as the initial state of the achievement. Possible values are: - "`HIDDEN`"- Achievement is hidden. - "`REVEALED`" - Achievement is revealed. - "`UNLOCKED`" - Achievement is unlocked. ',
      })
      .exactOptional(),
    definitionId: z
      .string()
      .meta({ description: 'The ID of an achievement for which player state has been updated.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetResponse`.',
      })
      .exactOptional(),
    updateOccurred: z
      .boolean()
      .meta({ description: 'Flag to indicate if the requested update actually occurred.' })
      .exactOptional(),
  })
  .meta({ description: 'An achievement reset response.' })

export type AchievementResetResponse = z.infer<typeof AchievementResetResponseSchema>

export const AchievementResetAllResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetAllResponse`.',
      })
      .exactOptional(),
    results: z
      .array(AchievementResetResponseSchema)
      .meta({ description: 'The achievement reset results.' })
      .exactOptional(),
  })
  .meta({ description: 'Achievement reset all response.' })

export type AchievementResetAllResponse = z.infer<typeof AchievementResetAllResponseSchema>

export const AchievementResetMultipleForAllRequestSchema = z.object({
  achievement_ids: z
    .array(z.string())
    .meta({ description: 'The IDs of achievements to reset.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
    })
    .exactOptional(),
})

export type AchievementResetMultipleForAllRequest = z.infer<
  typeof AchievementResetMultipleForAllRequestSchema
>

export const EventsResetMultipleForAllRequestSchema = z
  .object({
    event_ids: z
      .array(z.string())
      .meta({ description: 'The IDs of events to reset.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Multiple events reset all request.' })

export type EventsResetMultipleForAllRequest = z.infer<
  typeof EventsResetMultipleForAllRequestSchema
>

export const GamesPlayerLevelResourceSchema = z
  .object({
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

export type GamesPlayerLevelResource = z.infer<typeof GamesPlayerLevelResourceSchema>

export const GamesPlayerExperienceInfoResourceSchema = z
  .object({
    currentExperiencePoints: z
      .string()
      .meta({ description: 'The current number of experience points for the player.' })
      .exactOptional(),
    currentLevel: GamesPlayerLevelResourceSchema.meta({
      description: 'The current level of the player.',
    }).exactOptional(),
    lastLevelUpTimestampMillis: z
      .string()
      .meta({
        description:
          'The timestamp when the player was leveled up, in millis since Unix epoch UTC.',
      })
      .exactOptional(),
    nextLevel: GamesPlayerLevelResourceSchema.meta({
      description:
        'The next level of the player. If the current level is the maximum level, this should be same as the current level.',
    }).exactOptional(),
  })
  .meta({ description: "1P/3P metadata about the player's experience." })

export type GamesPlayerExperienceInfoResource = z.infer<
  typeof GamesPlayerExperienceInfoResourceSchema
>

export const ProfileSettingsSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#profileSettings`.',
      })
      .exactOptional(),
    profileVisible: z.boolean().exactOptional(),
  })
  .meta({ description: 'Profile settings' })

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
    experienceInfo: GamesPlayerExperienceInfoResourceSchema.meta({
      description: 'An object to represent Play Game experience information for the player.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#player`.',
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
      .meta({
        description:
          "An object representation of the individual components of the player's name. For some players, these fields may not be present.",
      })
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

export type Player = z.infer<typeof PlayerSchema>

export const HiddenPlayerSchema = z
  .object({
    hiddenTimeMillis: z
      .string()
      .meta({ description: 'Output only. The time this player was hidden.', readOnly: true })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Output only. Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayer`.',
        readOnly: true,
      })
      .exactOptional(),
    player: PlayerSchema.meta({
      description: 'Output only. The player information.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The HiddenPlayer resource.' })

export type HiddenPlayer = z.infer<typeof HiddenPlayerSchema>

export const HiddenPlayerListSchema = z
  .object({
    items: z.array(HiddenPlayerSchema).meta({ description: 'The players.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#hiddenPlayerList`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of hidden players.' })

export type HiddenPlayerList = z.infer<typeof HiddenPlayerListSchema>

export const PlayerScoreResetResponseSchema = z
  .object({
    definitionId: z
      .string()
      .meta({ description: 'The ID of an leaderboard for which player state has been updated.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetResponse`.',
      })
      .exactOptional(),
    resetScoreTimeSpans: z
      .array(z.string())
      .meta({
        description:
          'The time spans of the updated score. Possible values are: - "`ALL_TIME`" - The score is an all-time score. - "`WEEKLY`" - The score is a weekly score. - "`DAILY`" - The score is a daily score. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of reset leaderboard entry resources.' })

export type PlayerScoreResetResponse = z.infer<typeof PlayerScoreResetResponseSchema>

export const PlayerScoreResetAllResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#playerScoreResetAllResponse`.',
      })
      .exactOptional(),
    results: z
      .array(PlayerScoreResetResponseSchema)
      .meta({ description: 'The leaderboard reset results.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of leaderboard reset resources.' })

export type PlayerScoreResetAllResponse = z.infer<typeof PlayerScoreResetAllResponseSchema>

export const ScoresResetMultipleForAllRequestSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
    })
    .exactOptional(),
  leaderboard_ids: z
    .array(z.string())
    .meta({ description: 'The IDs of leaderboards to reset.' })
    .exactOptional(),
})

export type ScoresResetMultipleForAllRequest = z.infer<
  typeof ScoresResetMultipleForAllRequestSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AchievementResetAllResponseSchema,
})

export const postGamesV1managementAchievementsResetAllForAllPlayersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGamesV1managementAchievementsResetMultipleForAllPlayersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AchievementResetMultipleForAllRequestSchema,
})

export const postGamesV1managementAchievementsAchievementIdResetHandler = defineHandler({
  param: z.object({ achievementId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AchievementResetResponseSchema,
})

export const postGamesV1managementAchievementsAchievementIdResetForAllPlayersHandler =
  defineHandler({
    param: z.object({ achievementId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const getGamesV1managementApplicationsApplicationIdPlayersHiddenHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: HiddenPlayerListSchema,
})

export const postGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler =
  defineHandler({
    param: z.object({ applicationId: z.string(), playerId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const deleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerIdHandler =
  defineHandler({
    param: z.object({ applicationId: z.string(), playerId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const postGamesV1managementEventsResetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGamesV1managementEventsResetAllForAllPlayersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGamesV1managementEventsResetMultipleForAllPlayersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EventsResetMultipleForAllRequestSchema,
})

export const postGamesV1managementEventsEventIdResetHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGamesV1managementEventsEventIdResetForAllPlayersHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetHandler = defineHandler({
  param: z.object({ leaderboardId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlayerScoreResetResponseSchema,
})

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayersHandler =
  defineHandler({
    param: z.object({ leaderboardId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const postGamesV1managementScoresResetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PlayerScoreResetAllResponseSchema,
})

export const postGamesV1managementScoresResetAllForAllPlayersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGamesV1managementScoresResetMultipleForAllPlayersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ScoresResetMultipleForAllRequestSchema,
})
