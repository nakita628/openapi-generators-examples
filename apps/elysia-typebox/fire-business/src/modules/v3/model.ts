import { t, type UnwrapSchema } from 'elysia'
import { ApiErrorV3Schema, TransactionSchema } from '../../components/schemas'

export const V3Model = {
  getTransactionsByAccountIdv3Params: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getTransactionsByAccountIdv3Query: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
    dateRangeFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A millisecond epoch time specifying the date range start date.',
      }),
    ),
    dateRangeTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A millisecond epoch time specifying the date range end date.',
      }),
    ),
    startAfter: t.Optional(
      t.String({
        description:
          'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
      }),
    ),
  }),
  getTransactionsByAccountIdv3Response200: t.Object(
    {
      links: t.Optional(
        t.Array(
          t.Object({
            rel: t.Optional(
              t.String({
                example: 'self',
                description:
                  'The relationship of this link to the current object - self, next, prev page.',
              }),
            ),
            href: t.Optional(
              t.String({
                example:
                  'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                description: 'The URL of the linked page',
              }),
            ),
          }),
        ),
      ),
      content: t.Optional(t.Array(TransactionSchema)),
    },
    { title: 'transactions' },
  ),
  getTransactionsByAccountIdv3Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV3Schema)) },
    { title: 'apiErrors' },
  ),
  getTransactionsByAccountIdv3Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV3Schema)) },
    { title: 'apiErrors' },
  ),
  getTransactionsByAccountIdv3Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV3Schema)) },
    { title: 'apiErrors' },
  ),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
