import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listTransactionsHandler = new Hono().post(
  '/ListTransactions',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      CatalogId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description:
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        }),
      ),
      StatusFilter: Type.Optional(
        Type.Union(
          [
            Type.Literal('ALL'),
            Type.Literal('COMPLETED'),
            Type.Literal('ACTIVE'),
            Type.Literal('COMMITTED'),
            Type.Literal('ABORTED'),
          ],
          {
            description:
              ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
          },
        ),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'The maximum number of transactions to return in a single call.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          maxLength: 4096,
          description:
            'A continuation token if this is not the first call to retrieve transactions.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
