import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const LocalizedStringSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedString`.',
    }),
  ),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'The locale string.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The string value.' })),
})
  .annotate({ description: 'A localized string resource.' })
  .annotate({ identifier: 'LocalizedString' })

export type LocalizedString = Schema.Schema.Type<typeof LocalizedStringSchema>

export const LocalizedStringBundleSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedStringBundle`.',
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Array(LocalizedStringSchema).annotate({ description: 'The locale strings.' }),
  ),
})
  .annotate({ description: 'A localized string bundle resource.' })
  .annotate({ identifier: 'LocalizedStringBundle' })

export type LocalizedStringBundle = Schema.Schema.Type<typeof LocalizedStringBundleSchema>

export const AchievementConfigurationDetailSchema = Schema.Struct({
  description: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description: 'Localized strings for the achievement description.',
    }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon url of this achievement. Writes to this field are ignored.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationDetail`.',
    }),
  ),
  name: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description: 'Localized strings for the achievement name.',
    }),
  ),
  pointValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Point value for the achievement.',
    }),
  ),
  sortRank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sort rank of this achievement. Writes to this field are ignored.',
    }),
  ),
})
  .annotate({ description: 'An achievement configuration detail.' })
  .annotate({ identifier: 'AchievementConfigurationDetail' })

export type AchievementConfigurationDetail = Schema.Schema.Type<
  typeof AchievementConfigurationDetailSchema
>

export const AchievementConfigurationSchema = Schema.Struct({
  achievementType: Schema.optionalKey(
    Schema.Literals(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']).annotate({
      description: 'The type of the achievement.',
    }),
  ),
  draft: Schema.optionalKey(
    AchievementConfigurationDetailSchema.annotate({
      description: 'The draft data of the achievement.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the achievement.' })),
  initialState: Schema.optionalKey(
    Schema.Literals(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED']).annotate({
      description: 'The initial state of the achievement.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
    }),
  ),
  published: Schema.optionalKey(
    AchievementConfigurationDetailSchema.annotate({
      description: 'The read-only published data of the achievement.',
    }),
  ),
  stepsToUnlock: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Steps to unlock. Only applicable to incremental achievements.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token for this resource.' }),
  ),
})
  .annotate({ description: 'An achievement configuration resource.' })
  .annotate({ identifier: 'AchievementConfiguration' })

export type AchievementConfiguration = Schema.Schema.Type<typeof AchievementConfigurationSchema>

export const AchievementConfigurationListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AchievementConfigurationSchema).annotate({
      description: 'The achievement configurations.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
})
  .annotate({ description: 'A ListConfigurations response.' })
  .annotate({ identifier: 'AchievementConfigurationListResponse' })

export type AchievementConfigurationListResponse = Schema.Schema.Type<
  typeof AchievementConfigurationListResponseSchema
>

export const GamesNumberAffixConfigurationSchema = Schema.Struct({
  few: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description:
        'When the language requires special treatment of "small" numbers (as with 2, 3, and 4 in Czech; or numbers ending 2, 3, or 4 but not 12, 13, or 14 in Polish).',
    }),
  ),
  many: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description:
        'When the language requires special treatment of "large" numbers (as with numbers ending 11-99 in Maltese).',
    }),
  ),
  one: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description:
        'When the language requires special treatment of numbers like one (as with the number 1 in English and most other languages; in Russian, any number ending in 1 but not ending in 11 is in this class).',
    }),
  ),
  other: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description:
        'When the language does not require special treatment of the given quantity (as with all numbers in Chinese, or 42 in English).',
    }),
  ),
  two: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description:
        'When the language requires special treatment of numbers like two (as with 2 in Welsh, or 102 in Slovenian).',
    }),
  ),
  zero: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description: 'When the language requires special treatment of the number 0 (as in Arabic).',
    }),
  ),
})
  .annotate({ description: 'A number affix resource.' })
  .annotate({ identifier: 'GamesNumberAffixConfiguration' })

export type GamesNumberAffixConfiguration = Schema.Schema.Type<
  typeof GamesNumberAffixConfigurationSchema
>

export const GamesNumberFormatConfigurationSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The curreny code string. Only used for CURRENCY format type.',
    }),
  ),
  numDecimalPlaces: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of decimal places for number. Only used for NUMERIC format type.',
    }),
  ),
  numberFormatType: Schema.optionalKey(
    Schema.Literals([
      'NUMBER_FORMAT_TYPE_UNSPECIFIED',
      'NUMERIC',
      'TIME_DURATION',
      'CURRENCY',
    ]).annotate({ description: 'The formatting for the number.' }),
  ),
  suffix: Schema.optionalKey(
    GamesNumberAffixConfigurationSchema.annotate({
      description:
        'An optional suffix for the NUMERIC format type. These strings follow the same plural rules as all Android string resources.',
    }),
  ),
})
  .annotate({ description: 'A number format resource.' })
  .annotate({ identifier: 'GamesNumberFormatConfiguration' })

export type GamesNumberFormatConfiguration = Schema.Schema.Type<
  typeof GamesNumberFormatConfigurationSchema
>

export const LeaderboardConfigurationDetailSchema = Schema.Struct({
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon url of this leaderboard. Writes to this field are ignored.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationDetail`.',
    }),
  ),
  name: Schema.optionalKey(
    LocalizedStringBundleSchema.annotate({
      description: 'Localized strings for the leaderboard name.',
    }),
  ),
  scoreFormat: Schema.optionalKey(
    GamesNumberFormatConfigurationSchema.annotate({
      description: 'The score formatting for the leaderboard.',
    }),
  ),
  sortRank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sort rank of this leaderboard. Writes to this field are ignored.',
    }),
  ),
})
  .annotate({ description: 'A leaderboard configuration detail.' })
  .annotate({ identifier: 'LeaderboardConfigurationDetail' })

export type LeaderboardConfigurationDetail = Schema.Schema.Type<
  typeof LeaderboardConfigurationDetailSchema
>

export const LeaderboardConfigurationSchema = Schema.Struct({
  draft: Schema.optionalKey(
    LeaderboardConfigurationDetailSchema.annotate({
      description: 'The draft data of the leaderboard.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the leaderboard.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
    }),
  ),
  published: Schema.optionalKey(
    LeaderboardConfigurationDetailSchema.annotate({
      description: 'The read-only published data of the leaderboard.',
    }),
  ),
  scoreMax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maximum score that can be posted to this leaderboard.',
    }),
  ),
  scoreMin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Minimum score that can be posted to this leaderboard.',
    }),
  ),
  scoreOrder: Schema.optionalKey(
    Schema.Literals(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token for this resource.' }),
  ),
})
  .annotate({ description: 'An leaderboard configuration resource.' })
  .annotate({ identifier: 'LeaderboardConfiguration' })

export type LeaderboardConfiguration = Schema.Schema.Type<typeof LeaderboardConfigurationSchema>

export const LeaderboardConfigurationListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(LeaderboardConfigurationSchema).annotate({
      description: 'The leaderboard configurations.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationListResponse`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pagination token for the next page of results.' }),
  ),
})
  .annotate({ description: 'A ListConfigurations response.' })
  .annotate({ identifier: 'LeaderboardConfigurationListResponse' })

export type LeaderboardConfigurationListResponse = Schema.Schema.Type<
  typeof LeaderboardConfigurationListResponseSchema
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
