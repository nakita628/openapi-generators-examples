import { t, type UnwrapSchema } from 'elysia'

export const RecommendationsModel = {
  ListRecommendationsQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  ListRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecommendationsBody: t.Object({
    InsightId: t.String({
      pattern: '^[\\w-]*$',
      minLength: 1,
      maxLength: 100,
      description: ' The ID of the requested insight. ',
    }),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
    Locale: t.Optional(
      t.UnionEnum(
        [
          'DE_DE',
          'EN_US',
          'EN_GB',
          'ES_ES',
          'FR_FR',
          'IT_IT',
          'JA_JP',
          'KO_KR',
          'PT_BR',
          'ZH_CN',
          'ZH_TW',
        ],
        {
          description: 'A locale that specifies the language to use for recommendations.',
          default: undefined,
        },
      ),
    ),
    AccountId: t.Optional(
      t.String({
        pattern: '^\\d{12}$',
        minLength: 12,
        maxLength: 12,
        description: 'The ID of the Amazon Web Services account. ',
      }),
    ),
  }),
} as const

export type RecommendationsModel = {
  [k in keyof typeof RecommendationsModel]: UnwrapSchema<(typeof RecommendationsModel)[k]>
}
