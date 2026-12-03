import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LocalizedStringSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedString`.',
  ),
  'locale?': type('string').describe('The locale string.'),
  'value?': type('string').describe('The string value.'),
}).describe('A localized string resource.')

export type LocalizedString = typeof LocalizedStringSchema.infer

export const LocalizedStringBundleSchema = type({
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedStringBundle`.',
  ),
  'translations?': type(LocalizedStringSchema).array().describe('The locale strings.'),
}).describe('A localized string bundle resource.')

export type LocalizedStringBundle = typeof LocalizedStringBundleSchema.infer

export const AchievementConfigurationDetailSchema = type({
  'description?': LocalizedStringBundleSchema.describe(
    'Localized strings for the achievement description.',
  ),
  'iconUrl?': type('string').describe(
    'The icon url of this achievement. Writes to this field are ignored.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationDetail`.',
  ),
  'name?': LocalizedStringBundleSchema.describe('Localized strings for the achievement name.'),
  'pointValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Point value for the achievement.',
  ),
  'sortRank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sort rank of this achievement. Writes to this field are ignored.',
  ),
}).describe('An achievement configuration detail.')

export type AchievementConfigurationDetail = typeof AchievementConfigurationDetailSchema.infer

export const AchievementConfigurationSchema = type({
  'achievementType?': type("'ACHIEVEMENT_TYPE_UNSPECIFIED' | 'STANDARD' | 'INCREMENTAL'").describe(
    'The type of the achievement.',
  ),
  'draft?': AchievementConfigurationDetailSchema.describe('The draft data of the achievement.'),
  'id?': type('string').describe('The ID of the achievement.'),
  'initialState?': type("'INITIAL_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED'").describe(
    'The initial state of the achievement.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
  ),
  'published?': AchievementConfigurationDetailSchema.describe(
    'The read-only published data of the achievement.',
  ),
  'stepsToUnlock?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Steps to unlock. Only applicable to incremental achievements.',
  ),
  'token?': type('string').describe('The token for this resource.'),
}).describe('An achievement configuration resource.')

export type AchievementConfiguration = typeof AchievementConfigurationSchema.infer

export const AchievementConfigurationListResponseSchema = type({
  'items?': type(AchievementConfigurationSchema)
    .array()
    .describe('The achievement configurations.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationListResponse`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
}).describe('A ListConfigurations response.')

export type AchievementConfigurationListResponse =
  typeof AchievementConfigurationListResponseSchema.infer

export const GamesNumberAffixConfigurationSchema = type({
  'few?': LocalizedStringBundleSchema.describe(
    'When the language requires special treatment of "small" numbers (as with 2, 3, and 4 in Czech; or numbers ending 2, 3, or 4 but not 12, 13, or 14 in Polish).',
  ),
  'many?': LocalizedStringBundleSchema.describe(
    'When the language requires special treatment of "large" numbers (as with numbers ending 11-99 in Maltese).',
  ),
  'one?': LocalizedStringBundleSchema.describe(
    'When the language requires special treatment of numbers like one (as with the number 1 in English and most other languages; in Russian, any number ending in 1 but not ending in 11 is in this class).',
  ),
  'other?': LocalizedStringBundleSchema.describe(
    'When the language does not require special treatment of the given quantity (as with all numbers in Chinese, or 42 in English).',
  ),
  'two?': LocalizedStringBundleSchema.describe(
    'When the language requires special treatment of numbers like two (as with 2 in Welsh, or 102 in Slovenian).',
  ),
  'zero?': LocalizedStringBundleSchema.describe(
    'When the language requires special treatment of the number 0 (as in Arabic).',
  ),
}).describe('A number affix resource.')

export type GamesNumberAffixConfiguration = typeof GamesNumberAffixConfigurationSchema.infer

export const GamesNumberFormatConfigurationSchema = type({
  'currencyCode?': type('string').describe(
    'The curreny code string. Only used for CURRENCY format type.',
  ),
  'numDecimalPlaces?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of decimal places for number. Only used for NUMERIC format type.'),
  'numberFormatType?': type(
    "'NUMBER_FORMAT_TYPE_UNSPECIFIED' | 'NUMERIC' | 'TIME_DURATION' | 'CURRENCY'",
  ).describe('The formatting for the number.'),
  'suffix?': GamesNumberAffixConfigurationSchema.describe(
    'An optional suffix for the NUMERIC format type. These strings follow the same plural rules as all Android string resources.',
  ),
}).describe('A number format resource.')

export type GamesNumberFormatConfiguration = typeof GamesNumberFormatConfigurationSchema.infer

export const LeaderboardConfigurationDetailSchema = type({
  'iconUrl?': type('string').describe(
    'The icon url of this leaderboard. Writes to this field are ignored.',
  ),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationDetail`.',
  ),
  'name?': LocalizedStringBundleSchema.describe('Localized strings for the leaderboard name.'),
  'scoreFormat?': GamesNumberFormatConfigurationSchema.describe(
    'The score formatting for the leaderboard.',
  ),
  'sortRank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sort rank of this leaderboard. Writes to this field are ignored.',
  ),
}).describe('A leaderboard configuration detail.')

export type LeaderboardConfigurationDetail = typeof LeaderboardConfigurationDetailSchema.infer

export const LeaderboardConfigurationSchema = type({
  'draft?': LeaderboardConfigurationDetailSchema.describe('The draft data of the leaderboard.'),
  'id?': type('string').describe('The ID of the leaderboard.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
  ),
  'published?': LeaderboardConfigurationDetailSchema.describe(
    'The read-only published data of the leaderboard.',
  ),
  'scoreMax?': type('string').describe('Maximum score that can be posted to this leaderboard.'),
  'scoreMin?': type('string').describe('Minimum score that can be posted to this leaderboard.'),
  'scoreOrder?': "'SCORE_ORDER_UNSPECIFIED' | 'LARGER_IS_BETTER' | 'SMALLER_IS_BETTER'",
  'token?': type('string').describe('The token for this resource.'),
}).describe('An leaderboard configuration resource.')

export type LeaderboardConfiguration = typeof LeaderboardConfigurationSchema.infer

export const LeaderboardConfigurationListResponseSchema = type({
  'items?': type(LeaderboardConfigurationSchema)
    .array()
    .describe('The leaderboard configurations.'),
  'kind?': type('string').describe(
    'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationListResponse`.',
  ),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
}).describe('A ListConfigurations response.')

export type LeaderboardConfigurationListResponse =
  typeof LeaderboardConfigurationListResponseSchema.infer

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
  response: { '~standard': AchievementConfigurationSchema['~standard'] },
})

export const putGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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
  json: { '~standard': AchievementConfigurationSchema['~standard'] },
  response: { '~standard': AchievementConfigurationSchema['~standard'] },
})

export const deleteGamesV1configurationAchievementsAchievementIdHandler = defineHandler({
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

export const getGamesV1configurationApplicationsApplicationIdAchievementsHandler = defineHandler({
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
  response: { '~standard': AchievementConfigurationListResponseSchema['~standard'] },
})

export const postGamesV1configurationApplicationsApplicationIdAchievementsHandler = defineHandler({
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
  json: { '~standard': AchievementConfigurationSchema['~standard'] },
  response: { '~standard': AchievementConfigurationSchema['~standard'] },
})

export const getGamesV1configurationApplicationsApplicationIdLeaderboardsHandler = defineHandler({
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
  response: { '~standard': LeaderboardConfigurationListResponseSchema['~standard'] },
})

export const postGamesV1configurationApplicationsApplicationIdLeaderboardsHandler = defineHandler({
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
  json: { '~standard': LeaderboardConfigurationSchema['~standard'] },
  response: { '~standard': LeaderboardConfigurationSchema['~standard'] },
})

export const getGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
  response: { '~standard': LeaderboardConfigurationSchema['~standard'] },
})

export const putGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
  json: { '~standard': LeaderboardConfigurationSchema['~standard'] },
  response: { '~standard': LeaderboardConfigurationSchema['~standard'] },
})

export const deleteGamesV1configurationLeaderboardsLeaderboardIdHandler = defineHandler({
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
