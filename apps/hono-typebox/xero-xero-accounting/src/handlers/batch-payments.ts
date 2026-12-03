import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchPaymentsSchema,
  BatchPaymentDeleteSchema,
  BatchPaymentDeleteByUrlParamSchema,
  HistoryRecordsSchema,
} from '../components'

export const batchPaymentsHandler = new Hono()
  .get(
    '/BatchPayments',
    tbValidator(
      'query',
      Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments',
    tbValidator(
      'query',
      Type.Object({
        summarizeErrors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BatchPaymentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BatchPaymentDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID',
    tbValidator('param', Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments/:BatchPaymentID',
    tbValidator('param', Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BatchPaymentDeleteByUrlParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID/History',
    tbValidator('param', Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments/:BatchPaymentID/History',
    tbValidator('param', Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
