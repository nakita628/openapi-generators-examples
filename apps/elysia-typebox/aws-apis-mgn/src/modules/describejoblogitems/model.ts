import { t, type UnwrapSchema } from 'elysia'

export const DescribejoblogitemsModel = {
  DescribeJobLogItemsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeJobLogItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeJobLogItemsBody: t.Object({
    jobID: t.String({
      pattern: '^mgnjob-[0-9a-zA-Z]{17}$',
      minLength: 24,
      maxLength: 24,
      description: 'Request to describe Job log job ID.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Request to describe Job log item maximum results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Request to describe Job log next token.',
      }),
    ),
  }),
} as const

export type DescribejoblogitemsModel = {
  [k in keyof typeof DescribejoblogitemsModel]: UnwrapSchema<(typeof DescribejoblogitemsModel)[k]>
}
