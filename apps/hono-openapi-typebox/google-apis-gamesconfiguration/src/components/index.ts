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

export const LocalizedStringSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedString`.',
      }),
    ),
    locale: Type.Optional(Type.String({ description: 'The locale string.' })),
    value: Type.Optional(Type.String({ description: 'The string value.' })),
  },
  { ref: 'LocalizedString', description: 'A localized string resource.' },
)

export type LocalizedString = Static<typeof LocalizedStringSchema>

export const LocalizedStringBundleSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedStringBundle`.',
      }),
    ),
    translations: Type.Optional(
      Type.Array(LocalizedStringSchema, { description: 'The locale strings.' }),
    ),
  },
  { ref: 'LocalizedStringBundle', description: 'A localized string bundle resource.' },
)

export type LocalizedStringBundle = Static<typeof LocalizedStringBundleSchema>

export const AchievementConfigurationDetailSchema = Type.Object(
  {
    description: Type.Optional(LocalizedStringBundleSchema),
    iconUrl: Type.Optional(
      Type.String({
        description: 'The icon url of this achievement. Writes to this field are ignored.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationDetail`.',
      }),
    ),
    name: Type.Optional(LocalizedStringBundleSchema),
    pointValue: Type.Optional(Type.Integer({ description: 'Point value for the achievement.' })),
    sortRank: Type.Optional(
      Type.Integer({
        description: 'The sort rank of this achievement. Writes to this field are ignored.',
      }),
    ),
  },
  { ref: 'AchievementConfigurationDetail', description: 'An achievement configuration detail.' },
)

export type AchievementConfigurationDetail = Static<typeof AchievementConfigurationDetailSchema>

export const AchievementConfigurationSchema = Type.Object(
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
    draft: Type.Optional(AchievementConfigurationDetailSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the achievement.' })),
    initialState: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIAL_STATE_UNSPECIFIED'),
          Type.Literal('HIDDEN'),
          Type.Literal('REVEALED'),
        ],
        { description: 'The initial state of the achievement.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
      }),
    ),
    published: Type.Optional(AchievementConfigurationDetailSchema),
    stepsToUnlock: Type.Optional(
      Type.Integer({
        description: 'Steps to unlock. Only applicable to incremental achievements.',
      }),
    ),
    token: Type.Optional(Type.String({ description: 'The token for this resource.' })),
  },
  { ref: 'AchievementConfiguration', description: 'An achievement configuration resource.' },
)

export type AchievementConfiguration = Static<typeof AchievementConfigurationSchema>

export const AchievementConfigurationListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(AchievementConfigurationSchema, {
        description: 'The achievement configurations.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { ref: 'AchievementConfigurationListResponse', description: 'A ListConfigurations response.' },
)

export type AchievementConfigurationListResponse = Static<
  typeof AchievementConfigurationListResponseSchema
>

export const GamesNumberAffixConfigurationSchema = Type.Object(
  {
    few: Type.Optional(LocalizedStringBundleSchema),
    many: Type.Optional(LocalizedStringBundleSchema),
    one: Type.Optional(LocalizedStringBundleSchema),
    other: Type.Optional(LocalizedStringBundleSchema),
    two: Type.Optional(LocalizedStringBundleSchema),
    zero: Type.Optional(LocalizedStringBundleSchema),
  },
  { ref: 'GamesNumberAffixConfiguration', description: 'A number affix resource.' },
)

export type GamesNumberAffixConfiguration = Static<typeof GamesNumberAffixConfigurationSchema>

export const GamesNumberFormatConfigurationSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The curreny code string. Only used for CURRENCY format type.' }),
    ),
    numDecimalPlaces: Type.Optional(
      Type.Integer({
        description: 'The number of decimal places for number. Only used for NUMERIC format type.',
      }),
    ),
    numberFormatType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NUMBER_FORMAT_TYPE_UNSPECIFIED'),
          Type.Literal('NUMERIC'),
          Type.Literal('TIME_DURATION'),
          Type.Literal('CURRENCY'),
        ],
        { description: 'The formatting for the number.' },
      ),
    ),
    suffix: Type.Optional(GamesNumberAffixConfigurationSchema),
  },
  { ref: 'GamesNumberFormatConfiguration', description: 'A number format resource.' },
)

export type GamesNumberFormatConfiguration = Static<typeof GamesNumberFormatConfigurationSchema>

export const LeaderboardConfigurationDetailSchema = Type.Object(
  {
    iconUrl: Type.Optional(
      Type.String({
        description: 'The icon url of this leaderboard. Writes to this field are ignored.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationDetail`.',
      }),
    ),
    name: Type.Optional(LocalizedStringBundleSchema),
    scoreFormat: Type.Optional(GamesNumberFormatConfigurationSchema),
    sortRank: Type.Optional(
      Type.Integer({
        description: 'The sort rank of this leaderboard. Writes to this field are ignored.',
      }),
    ),
  },
  { ref: 'LeaderboardConfigurationDetail', description: 'A leaderboard configuration detail.' },
)

export type LeaderboardConfigurationDetail = Static<typeof LeaderboardConfigurationDetailSchema>

export const LeaderboardConfigurationSchema = Type.Object(
  {
    draft: Type.Optional(LeaderboardConfigurationDetailSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the leaderboard.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
      }),
    ),
    published: Type.Optional(LeaderboardConfigurationDetailSchema),
    scoreMax: Type.Optional(
      Type.String({ description: 'Maximum score that can be posted to this leaderboard.' }),
    ),
    scoreMin: Type.Optional(
      Type.String({ description: 'Minimum score that can be posted to this leaderboard.' }),
    ),
    scoreOrder: Type.Optional(
      Type.Union([
        Type.Literal('SCORE_ORDER_UNSPECIFIED'),
        Type.Literal('LARGER_IS_BETTER'),
        Type.Literal('SMALLER_IS_BETTER'),
      ]),
    ),
    token: Type.Optional(Type.String({ description: 'The token for this resource.' })),
  },
  { ref: 'LeaderboardConfiguration', description: 'An leaderboard configuration resource.' },
)

export type LeaderboardConfiguration = Static<typeof LeaderboardConfigurationSchema>

export const LeaderboardConfigurationListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(LeaderboardConfigurationSchema, {
        description: 'The leaderboard configurations.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationListResponse`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { ref: 'LeaderboardConfigurationListResponse', description: 'A ListConfigurations response.' },
)

export type LeaderboardConfigurationListResponse = Static<
  typeof LeaderboardConfigurationListResponseSchema
>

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
