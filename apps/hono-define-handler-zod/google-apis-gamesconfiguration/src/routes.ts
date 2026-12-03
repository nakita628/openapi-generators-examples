import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LocalizedStringSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedString`.',
      })
      .exactOptional(),
    locale: z.string().meta({ description: 'The locale string.' }).exactOptional(),
    value: z.string().meta({ description: 'The string value.' }).exactOptional(),
  })
  .meta({ description: 'A localized string resource.' })

export type LocalizedString = z.infer<typeof LocalizedStringSchema>

export const LocalizedStringBundleSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedStringBundle`.',
      })
      .exactOptional(),
    translations: z
      .array(LocalizedStringSchema)
      .meta({ description: 'The locale strings.' })
      .exactOptional(),
  })
  .meta({ description: 'A localized string bundle resource.' })

export type LocalizedStringBundle = z.infer<typeof LocalizedStringBundleSchema>

export const AchievementConfigurationDetailSchema = z
  .object({
    description: LocalizedStringBundleSchema.meta({
      description: 'Localized strings for the achievement description.',
    }).exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: 'The icon url of this achievement. Writes to this field are ignored.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationDetail`.',
      })
      .exactOptional(),
    name: LocalizedStringBundleSchema.meta({
      description: 'Localized strings for the achievement name.',
    }).exactOptional(),
    pointValue: z.int32().meta({ description: 'Point value for the achievement.' }).exactOptional(),
    sortRank: z
      .int32()
      .meta({ description: 'The sort rank of this achievement. Writes to this field are ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'An achievement configuration detail.' })

export type AchievementConfigurationDetail = z.infer<typeof AchievementConfigurationDetailSchema>

export const AchievementConfigurationSchema = z
  .object({
    achievementType: z
      .enum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'])
      .meta({ description: 'The type of the achievement.' })
      .exactOptional(),
    draft: AchievementConfigurationDetailSchema.meta({
      description: 'The draft data of the achievement.',
    }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the achievement.' }).exactOptional(),
    initialState: z
      .enum(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED'])
      .meta({ description: 'The initial state of the achievement.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
      })
      .exactOptional(),
    published: AchievementConfigurationDetailSchema.meta({
      description: 'The read-only published data of the achievement.',
    }).exactOptional(),
    stepsToUnlock: z
      .int32()
      .meta({ description: 'Steps to unlock. Only applicable to incremental achievements.' })
      .exactOptional(),
    token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
  })
  .meta({ description: 'An achievement configuration resource.' })

export type AchievementConfiguration = z.infer<typeof AchievementConfigurationSchema>

export const AchievementConfigurationListResponseSchema = z
  .object({
    items: z
      .array(AchievementConfigurationSchema)
      .meta({ description: 'The achievement configurations.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A ListConfigurations response.' })

export type AchievementConfigurationListResponse = z.infer<
  typeof AchievementConfigurationListResponseSchema
>

export const GamesNumberAffixConfigurationSchema = z
  .object({
    few: LocalizedStringBundleSchema.meta({
      description:
        'When the language requires special treatment of "small" numbers (as with 2, 3, and 4 in Czech; or numbers ending 2, 3, or 4 but not 12, 13, or 14 in Polish).',
    }).exactOptional(),
    many: LocalizedStringBundleSchema.meta({
      description:
        'When the language requires special treatment of "large" numbers (as with numbers ending 11-99 in Maltese).',
    }).exactOptional(),
    one: LocalizedStringBundleSchema.meta({
      description:
        'When the language requires special treatment of numbers like one (as with the number 1 in English and most other languages; in Russian, any number ending in 1 but not ending in 11 is in this class).',
    }).exactOptional(),
    other: LocalizedStringBundleSchema.meta({
      description:
        'When the language does not require special treatment of the given quantity (as with all numbers in Chinese, or 42 in English).',
    }).exactOptional(),
    two: LocalizedStringBundleSchema.meta({
      description:
        'When the language requires special treatment of numbers like two (as with 2 in Welsh, or 102 in Slovenian).',
    }).exactOptional(),
    zero: LocalizedStringBundleSchema.meta({
      description: 'When the language requires special treatment of the number 0 (as in Arabic).',
    }).exactOptional(),
  })
  .meta({ description: 'A number affix resource.' })

export type GamesNumberAffixConfiguration = z.infer<typeof GamesNumberAffixConfigurationSchema>

export const GamesNumberFormatConfigurationSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The curreny code string. Only used for CURRENCY format type.' })
      .exactOptional(),
    numDecimalPlaces: z
      .int32()
      .meta({
        description: 'The number of decimal places for number. Only used for NUMERIC format type.',
      })
      .exactOptional(),
    numberFormatType: z
      .enum(['NUMBER_FORMAT_TYPE_UNSPECIFIED', 'NUMERIC', 'TIME_DURATION', 'CURRENCY'])
      .meta({ description: 'The formatting for the number.' })
      .exactOptional(),
    suffix: GamesNumberAffixConfigurationSchema.meta({
      description:
        'An optional suffix for the NUMERIC format type. These strings follow the same plural rules as all Android string resources.',
    }).exactOptional(),
  })
  .meta({ description: 'A number format resource.' })

export type GamesNumberFormatConfiguration = z.infer<typeof GamesNumberFormatConfigurationSchema>

export const LeaderboardConfigurationDetailSchema = z
  .object({
    iconUrl: z
      .string()
      .meta({ description: 'The icon url of this leaderboard. Writes to this field are ignored.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationDetail`.',
      })
      .exactOptional(),
    name: LocalizedStringBundleSchema.meta({
      description: 'Localized strings for the leaderboard name.',
    }).exactOptional(),
    scoreFormat: GamesNumberFormatConfigurationSchema.meta({
      description: 'The score formatting for the leaderboard.',
    }).exactOptional(),
    sortRank: z
      .int32()
      .meta({ description: 'The sort rank of this leaderboard. Writes to this field are ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'A leaderboard configuration detail.' })

export type LeaderboardConfigurationDetail = z.infer<typeof LeaderboardConfigurationDetailSchema>

export const LeaderboardConfigurationSchema = z
  .object({
    draft: LeaderboardConfigurationDetailSchema.meta({
      description: 'The draft data of the leaderboard.',
    }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the leaderboard.' }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
      })
      .exactOptional(),
    published: LeaderboardConfigurationDetailSchema.meta({
      description: 'The read-only published data of the leaderboard.',
    }).exactOptional(),
    scoreMax: z
      .string()
      .meta({ description: 'Maximum score that can be posted to this leaderboard.' })
      .exactOptional(),
    scoreMin: z
      .string()
      .meta({ description: 'Minimum score that can be posted to this leaderboard.' })
      .exactOptional(),
    scoreOrder: z
      .enum(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER'])
      .exactOptional(),
    token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
  })
  .meta({ description: 'An leaderboard configuration resource.' })

export type LeaderboardConfiguration = z.infer<typeof LeaderboardConfigurationSchema>

export const LeaderboardConfigurationListResponseSchema = z
  .object({
    items: z
      .array(LeaderboardConfigurationSchema)
      .meta({ description: 'The leaderboard configurations.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationListResponse`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A ListConfigurations response.' })

export type LeaderboardConfigurationListResponse = z.infer<
  typeof LeaderboardConfigurationListResponseSchema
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
        'https://www.googleapis.com/auth/androidpublisher':
          'View and manage your Google Play Developer account',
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
        'https://www.googleapis.com/auth/androidpublisher':
          'View and manage your Google Play Developer account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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
  response: AchievementConfigurationSchema,
})

export const putGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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
  json: AchievementConfigurationSchema,
  response: AchievementConfigurationSchema,
})

export const deleteGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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

export const getGamesV1configurationApplicationsApplicationIdAchievementsHandler = defineHandler({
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
  response: AchievementConfigurationListResponseSchema,
})

export const postGamesV1configurationApplicationsApplicationIdAchievementsHandler = defineHandler({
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
  }),
  json: AchievementConfigurationSchema,
  response: AchievementConfigurationSchema,
})

export const getGamesV1configurationApplicationsApplicationIdLeaderboardsHandler = defineHandler({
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
  response: LeaderboardConfigurationListResponseSchema,
})

export const postGamesV1configurationApplicationsApplicationIdLeaderboardsHandler = defineHandler({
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
  }),
  json: LeaderboardConfigurationSchema,
  response: LeaderboardConfigurationSchema,
})

export const getGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
  response: LeaderboardConfigurationSchema,
})

export const putGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
  json: LeaderboardConfigurationSchema,
  response: LeaderboardConfigurationSchema,
})

export const deleteGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
