import { Elysia } from 'elysia'
import {
  ErrorConditionSchema,
  PaymentInstrumentTypeSchema,
  PaymentTotalsSchema,
  ReconciliationRequestSchema,
  ReconciliationResponseSchema,
  ReconciliationTypeSchema,
  ResponseSchema,
  ResultSchema,
  TransactionTotalsSchema,
  TransactionTypeSchema,
} from '../../components/schemas'
import { ReconciliationModel } from './model'

export const reconciliation = new Elysia()
  .model({
    ErrorCondition: ErrorConditionSchema,
    PaymentInstrumentType: PaymentInstrumentTypeSchema,
    PaymentTotals: PaymentTotalsSchema,
    ReconciliationRequest: ReconciliationRequestSchema,
    ReconciliationResponse: ReconciliationResponseSchema,
    ReconciliationType: ReconciliationTypeSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
    TransactionTotals: TransactionTotalsSchema,
    TransactionType: TransactionTypeSchema,
  })
  .post('/reconciliation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReconciliationRequest',
    response: { 200: 'ReconciliationResponse' },
    detail: {
      tags: [],
      summary: 'Reconciliation Request',
      description:
        'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
      operationId: 'postReconciliation',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
