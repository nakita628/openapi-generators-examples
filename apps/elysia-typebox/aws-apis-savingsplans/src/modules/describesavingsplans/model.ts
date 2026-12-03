import { t, type UnwrapSchema } from 'elysia'
import {
  SavingsPlanArnSchema,
  SavingsPlanFilterSchema,
  SavingsPlanIdSchema,
  SavingsPlanStateSchema,
} from '../../components/schemas'

export const DescribesavingsplansModel = {
  DescribeSavingsPlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSavingsPlansBody: t.Object({
    savingsPlanArns: t.Optional(
      t.Array(SavingsPlanArnSchema, {
        maxItems: 100,
        description: 'The Amazon Resource Names (ARN) of the Savings Plans.',
      }),
    ),
    savingsPlanIds: t.Optional(
      t.Array(SavingsPlanIdSchema, { description: 'The IDs of the Savings Plans.' }),
    ),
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
    states: t.Optional(t.Array(SavingsPlanStateSchema, { description: 'The states.' })),
    filters: t.Optional(t.Array(SavingsPlanFilterSchema, { description: 'The filters.' })),
  }),
} as const

export type DescribesavingsplansModel = {
  [k in keyof typeof DescribesavingsplansModel]: UnwrapSchema<(typeof DescribesavingsplansModel)[k]>
}
