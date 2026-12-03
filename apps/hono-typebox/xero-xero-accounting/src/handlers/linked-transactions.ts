import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LinkedTransactionsSchema, LinkedTransactionSchema } from '../components'

export const linkedTransactionsHandler = new Hono()
  .get(
    '/LinkedTransactions',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        LinkedTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
        SourceTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
        ContactID: Type.Optional(Type.String({ format: 'uuid' })),
        Status: Type.Optional(Type.String()),
        TargetTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/LinkedTransactions',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LinkedTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LinkedTransactions/:LinkedTransactionID',
    tbValidator('param', Type.Object({ LinkedTransactionID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LinkedTransactions/:LinkedTransactionID',
    tbValidator('param', Type.Object({ LinkedTransactionID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', LinkedTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LinkedTransactions/:LinkedTransactionID',
    tbValidator('param', Type.Object({ LinkedTransactionID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
