import { t, type UnwrapSchema } from 'elysia'
import { SavingsPlanRateFilterSchema } from '../../components/schemas'

export const DescribesavingsplanratesModel = {
  DescribeSavingsPlanRatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSavingsPlanRatesBody: t.Object({
    savingsPlanId: t.String({ description: 'The ID of the Savings Plan.' }),
    filters: t.Optional(t.Array(SavingsPlanRateFilterSchema, { description: 'The filters.' })),
    nextToken: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9/=\\+]+$',
        maxLength: 1024,
        description: 'The token for the next page of results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      }),
    ),
  }),
} as const

export type DescribesavingsplanratesModel = {
  [k in keyof typeof DescribesavingsplanratesModel]: UnwrapSchema<
    (typeof DescribesavingsplanratesModel)[k]
  >
}
