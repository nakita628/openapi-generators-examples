import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listTransactionsHandler = new Hono().post(
  '/ListTransactions',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        })
        .exactOptional(),
      StatusFilter: z
        .enum(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED'])
        .meta({
          description:
            ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'The maximum number of transactions to return in a single call.' })
        .exactOptional(),
      NextToken: z
        .string()
        .max(4096)
        .meta({
          description:
            'A continuation token if this is not the first call to retrieve transactions.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
