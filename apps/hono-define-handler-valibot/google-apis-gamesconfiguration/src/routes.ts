import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LocalizedStringSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedString`.',
        ),
      ),
      locale: v.pipe(v.string(), v.description('The locale string.')),
      value: v.pipe(v.string(), v.description('The string value.')),
    }),
  ),
  v.description('A localized string resource.'),
)

export type LocalizedString = v.InferOutput<typeof LocalizedStringSchema>

export const LocalizedStringBundleSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedStringBundle`.',
        ),
      ),
      translations: v.pipe(v.array(LocalizedStringSchema), v.description('The locale strings.')),
    }),
  ),
  v.description('A localized string bundle resource.'),
)

export type LocalizedStringBundle = v.InferOutput<typeof LocalizedStringBundleSchema>

export const AchievementConfigurationDetailSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        LocalizedStringBundleSchema,
        v.description('Localized strings for the achievement description.'),
      ),
      iconUrl: v.pipe(
        v.string(),
        v.description('The icon url of this achievement. Writes to this field are ignored.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationDetail`.',
        ),
      ),
      name: v.pipe(
        LocalizedStringBundleSchema,
        v.description('Localized strings for the achievement name.'),
      ),
      pointValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Point value for the achievement.'),
      ),
      sortRank: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The sort rank of this achievement. Writes to this field are ignored.'),
      ),
    }),
  ),
  v.description('An achievement configuration detail.'),
)

export type AchievementConfigurationDetail = v.InferOutput<
  typeof AchievementConfigurationDetailSchema
>

export const AchievementConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      achievementType: v.pipe(
        v.picklist(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']),
        v.description('The type of the achievement.'),
      ),
      draft: v.pipe(
        AchievementConfigurationDetailSchema,
        v.description('The draft data of the achievement.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the achievement.')),
      initialState: v.pipe(
        v.picklist(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED']),
        v.description('The initial state of the achievement.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
        ),
      ),
      published: v.pipe(
        AchievementConfigurationDetailSchema,
        v.description('The read-only published data of the achievement.'),
      ),
      stepsToUnlock: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Steps to unlock. Only applicable to incremental achievements.'),
      ),
      token: v.pipe(v.string(), v.description('The token for this resource.')),
    }),
  ),
  v.description('An achievement configuration resource.'),
)

export type AchievementConfiguration = v.InferOutput<typeof AchievementConfigurationSchema>

export const AchievementConfigurationListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(AchievementConfigurationSchema),
        v.description('The achievement configurations.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
    }),
  ),
  v.description('A ListConfigurations response.'),
)

export type AchievementConfigurationListResponse = v.InferOutput<
  typeof AchievementConfigurationListResponseSchema
>

export const GamesNumberAffixConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      few: v.pipe(
        LocalizedStringBundleSchema,
        v.description(
          'When the language requires special treatment of "small" numbers (as with 2, 3, and 4 in Czech; or numbers ending 2, 3, or 4 but not 12, 13, or 14 in Polish).',
        ),
      ),
      many: v.pipe(
        LocalizedStringBundleSchema,
        v.description(
          'When the language requires special treatment of "large" numbers (as with numbers ending 11-99 in Maltese).',
        ),
      ),
      one: v.pipe(
        LocalizedStringBundleSchema,
        v.description(
          'When the language requires special treatment of numbers like one (as with the number 1 in English and most other languages; in Russian, any number ending in 1 but not ending in 11 is in this class).',
        ),
      ),
      other: v.pipe(
        LocalizedStringBundleSchema,
        v.description(
          'When the language does not require special treatment of the given quantity (as with all numbers in Chinese, or 42 in English).',
        ),
      ),
      two: v.pipe(
        LocalizedStringBundleSchema,
        v.description(
          'When the language requires special treatment of numbers like two (as with 2 in Welsh, or 102 in Slovenian).',
        ),
      ),
      zero: v.pipe(
        LocalizedStringBundleSchema,
        v.description(
          'When the language requires special treatment of the number 0 (as in Arabic).',
        ),
      ),
    }),
  ),
  v.description('A number affix resource.'),
)

export type GamesNumberAffixConfiguration = v.InferOutput<
  typeof GamesNumberAffixConfigurationSchema
>

export const GamesNumberFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The curreny code string. Only used for CURRENCY format type.'),
      ),
      numDecimalPlaces: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of decimal places for number. Only used for NUMERIC format type.',
        ),
      ),
      numberFormatType: v.pipe(
        v.picklist(['NUMBER_FORMAT_TYPE_UNSPECIFIED', 'NUMERIC', 'TIME_DURATION', 'CURRENCY']),
        v.description('The formatting for the number.'),
      ),
      suffix: v.pipe(
        GamesNumberAffixConfigurationSchema,
        v.description(
          'An optional suffix for the NUMERIC format type. These strings follow the same plural rules as all Android string resources.',
        ),
      ),
    }),
  ),
  v.description('A number format resource.'),
)

export type GamesNumberFormatConfiguration = v.InferOutput<
  typeof GamesNumberFormatConfigurationSchema
>

export const LeaderboardConfigurationDetailSchema = v.pipe(
  v.partial(
    v.object({
      iconUrl: v.pipe(
        v.string(),
        v.description('The icon url of this leaderboard. Writes to this field are ignored.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationDetail`.',
        ),
      ),
      name: v.pipe(
        LocalizedStringBundleSchema,
        v.description('Localized strings for the leaderboard name.'),
      ),
      scoreFormat: v.pipe(
        GamesNumberFormatConfigurationSchema,
        v.description('The score formatting for the leaderboard.'),
      ),
      sortRank: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The sort rank of this leaderboard. Writes to this field are ignored.'),
      ),
    }),
  ),
  v.description('A leaderboard configuration detail.'),
)

export type LeaderboardConfigurationDetail = v.InferOutput<
  typeof LeaderboardConfigurationDetailSchema
>

export const LeaderboardConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      draft: v.pipe(
        LeaderboardConfigurationDetailSchema,
        v.description('The draft data of the leaderboard.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the leaderboard.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
        ),
      ),
      published: v.pipe(
        LeaderboardConfigurationDetailSchema,
        v.description('The read-only published data of the leaderboard.'),
      ),
      scoreMax: v.pipe(
        v.string(),
        v.description('Maximum score that can be posted to this leaderboard.'),
      ),
      scoreMin: v.pipe(
        v.string(),
        v.description('Minimum score that can be posted to this leaderboard.'),
      ),
      scoreOrder: v.picklist(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
      token: v.pipe(v.string(), v.description('The token for this resource.')),
    }),
  ),
  v.description('An leaderboard configuration resource.'),
)

export type LeaderboardConfiguration = v.InferOutput<typeof LeaderboardConfigurationSchema>

export const LeaderboardConfigurationListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(LeaderboardConfigurationSchema),
        v.description('The leaderboard configurations.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationListResponse`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
    }),
  ),
  v.description('A ListConfigurations response.'),
)

export type LeaderboardConfigurationListResponse = v.InferOutput<
  typeof LeaderboardConfigurationListResponseSchema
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
  response: AchievementConfigurationSchema,
})

export const putGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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
  json: AchievementConfigurationSchema,
  response: AchievementConfigurationSchema,
})

export const deleteGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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

export const getGamesV1configurationApplicationsApplicationIdAchievementsHandler = defineHandler({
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
  response: AchievementConfigurationListResponseSchema,
})

export const postGamesV1configurationApplicationsApplicationIdAchievementsHandler = defineHandler({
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
  json: AchievementConfigurationSchema,
  response: AchievementConfigurationSchema,
})

export const getGamesV1configurationApplicationsApplicationIdLeaderboardsHandler = defineHandler({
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
  response: LeaderboardConfigurationListResponseSchema,
})

export const postGamesV1configurationApplicationsApplicationIdLeaderboardsHandler = defineHandler({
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
  json: LeaderboardConfigurationSchema,
  response: LeaderboardConfigurationSchema,
})

export const getGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
  response: LeaderboardConfigurationSchema,
})

export const putGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
  json: LeaderboardConfigurationSchema,
  response: LeaderboardConfigurationSchema,
})

export const deleteGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
