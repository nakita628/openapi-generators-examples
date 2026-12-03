import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pendingTransactionsHandler = new Hono()
  .get(
    '/pending_transactions',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        account_id: Type.Optional(
          Type.String({
            description: 'Filter pending transactions to those belonging to the specified Account.',
          }),
        ),
        route_id: Type.Optional(
          Type.String({
            description: 'Filter pending transactions to those belonging to the specified Route.',
          }),
        ),
        source_id: Type.Optional(
          Type.String({
            description: 'Filter pending transactions to those caused by the specified source.',
          }),
        ),
        'status.in': Type.Optional(
          Type.Array(Type.Union([Type.Literal('pending'), Type.Literal('complete')]), {
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pending_transactions/:pending_transaction_id',
    tbValidator(
      'param',
      Type.Object({
        pending_transaction_id: Type.String({
          description: 'The identifier of the Pending Transaction.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
