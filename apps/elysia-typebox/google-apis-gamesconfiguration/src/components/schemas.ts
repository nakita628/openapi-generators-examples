import { t } from 'elysia'

export const LocalizedStringSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedString`.',
      }),
    ),
    locale: t.Optional(t.String({ description: 'The locale string.' })),
    value: t.Optional(t.String({ description: 'The string value.' })),
  },
  { description: 'A localized string resource.' },
)

export const LocalizedStringBundleSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#localizedStringBundle`.',
      }),
    ),
    translations: t.Optional(
      t.Array(LocalizedStringSchema, { description: 'The locale strings.' }),
    ),
  },
  { description: 'A localized string bundle resource.' },
)

export const AchievementConfigurationDetailSchema = t.Object(
  {
    description: t.Optional(LocalizedStringBundleSchema),
    iconUrl: t.Optional(
      t.String({
        description: 'The icon url of this achievement. Writes to this field are ignored.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationDetail`.',
      }),
    ),
    name: t.Optional(LocalizedStringBundleSchema),
    pointValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Point value for the achievement.',
      }),
    ),
    sortRank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sort rank of this achievement. Writes to this field are ignored.',
      }),
    ),
  },
  { description: 'An achievement configuration detail.' },
)

export const AchievementConfigurationSchema = t.Object(
  {
    achievementType: t.Optional(
      t.UnionEnum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'], {
        description: 'The type of the achievement.',
        default: undefined,
      }),
    ),
    draft: t.Optional(AchievementConfigurationDetailSchema),
    id: t.Optional(t.String({ description: 'The ID of the achievement.' })),
    initialState: t.Optional(
      t.UnionEnum(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED'], {
        description: 'The initial state of the achievement.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
      }),
    ),
    published: t.Optional(AchievementConfigurationDetailSchema),
    stepsToUnlock: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Steps to unlock. Only applicable to incremental achievements.',
      }),
    ),
    token: t.Optional(t.String({ description: 'The token for this resource.' })),
  },
  { description: 'An achievement configuration resource.' },
)

export const AchievementConfigurationListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(AchievementConfigurationSchema, { description: 'The achievement configurations.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfigurationListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { description: 'A ListConfigurations response.' },
)

export const GamesNumberAffixConfigurationSchema = t.Object(
  {
    few: t.Optional(LocalizedStringBundleSchema),
    many: t.Optional(LocalizedStringBundleSchema),
    one: t.Optional(LocalizedStringBundleSchema),
    other: t.Optional(LocalizedStringBundleSchema),
    two: t.Optional(LocalizedStringBundleSchema),
    zero: t.Optional(LocalizedStringBundleSchema),
  },
  { description: 'A number affix resource.' },
)

export const GamesNumberFormatConfigurationSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The curreny code string. Only used for CURRENCY format type.' }),
    ),
    numDecimalPlaces: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of decimal places for number. Only used for NUMERIC format type.',
      }),
    ),
    numberFormatType: t.Optional(
      t.UnionEnum(['NUMBER_FORMAT_TYPE_UNSPECIFIED', 'NUMERIC', 'TIME_DURATION', 'CURRENCY'], {
        description: 'The formatting for the number.',
        default: undefined,
      }),
    ),
    suffix: t.Optional(GamesNumberAffixConfigurationSchema),
  },
  { description: 'A number format resource.' },
)

export const LeaderboardConfigurationDetailSchema = t.Object(
  {
    iconUrl: t.Optional(
      t.String({
        description: 'The icon url of this leaderboard. Writes to this field are ignored.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationDetail`.',
      }),
    ),
    name: t.Optional(LocalizedStringBundleSchema),
    scoreFormat: t.Optional(GamesNumberFormatConfigurationSchema),
    sortRank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The sort rank of this leaderboard. Writes to this field are ignored.',
      }),
    ),
  },
  { description: 'A leaderboard configuration detail.' },
)

export const LeaderboardConfigurationSchema = t.Object(
  {
    draft: t.Optional(LeaderboardConfigurationDetailSchema),
    id: t.Optional(t.String({ description: 'The ID of the leaderboard.' })),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
      }),
    ),
    published: t.Optional(LeaderboardConfigurationDetailSchema),
    scoreMax: t.Optional(
      t.String({ description: 'Maximum score that can be posted to this leaderboard.' }),
    ),
    scoreMin: t.Optional(
      t.String({ description: 'Minimum score that can be posted to this leaderboard.' }),
    ),
    scoreOrder: t.Optional(
      t.UnionEnum(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER'], {
        default: undefined,
      }),
    ),
    token: t.Optional(t.String({ description: 'The token for this resource.' })),
  },
  { description: 'An leaderboard configuration resource.' },
)

export const LeaderboardConfigurationListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(LeaderboardConfigurationSchema, { description: 'The leaderboard configurations.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfigurationListResponse`.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { description: 'A ListConfigurations response.' },
)
