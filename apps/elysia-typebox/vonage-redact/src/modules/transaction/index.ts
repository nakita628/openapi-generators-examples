import { Elysia, t } from 'elysia'
import {
  ErrorInvalidIdSchema,
  ErrorInvalidJsonSchema,
  ErrorPrematureRedactionSchema,
  ErrorThrottledSchema,
  ErrorUnauthorizedSchema,
  ErrorUnprovisionedSchema,
  ErrorUnsupportedProductSchema,
  RedactTransactionSchema,
} from '../../components/schemas'
import { TransactionModel } from './model'

export const transaction = new Elysia()
  .model({
    ErrorInvalidId: ErrorInvalidIdSchema,
    ErrorInvalidJson: ErrorInvalidJsonSchema,
    ErrorPrematureRedaction: ErrorPrematureRedactionSchema,
    ErrorThrottled: ErrorThrottledSchema,
    ErrorUnauthorized: ErrorUnauthorizedSchema,
    ErrorUnprovisioned: ErrorUnprovisionedSchema,
    ErrorUnsupportedProduct: ErrorUnsupportedProductSchema,
    RedactTransaction: RedactTransactionSchema,
  })
  .post('/transaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RedactTransaction',
    response: {
      204: t.Void(),
      401: 'ErrorUnauthorized',
      403: TransactionModel.redactMessageResponse403,
      404: 'ErrorInvalidId',
      422: TransactionModel.redactMessageResponse422,
      429: 'ErrorThrottled',
    },
    detail: {
      tags: [],
      summary: 'Redact a specific message',
      operationId: 'redact-message',
      security: [{ basicAuth: [] }],
    },
  })
