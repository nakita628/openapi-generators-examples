import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchPaymentDeleteSchema,
  BatchPaymentSchema,
  BatchPaymentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const BatchPaymentsRouter = t.router({
  getBatchPayments: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(BatchPaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPayments: t.procedure
    .input(
      type({ 'summarizeErrors?': 'boolean', 'BatchPayments?': type(BatchPaymentSchema).array() }),
    )
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPayments: t.procedure
    .input(BatchPaymentDeleteSchema)
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentID: t.procedure
    .input(type({ BatchPaymentID: 'string.uuid' }))
    .output(BatchPaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPaymentsBatchPaymentID: t.procedure
    .input(
      type({
        BatchPaymentID: 'string.uuid',
        Status: type('string').describe('The status of the batch payment.'),
      }),
    )
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(type({ BatchPaymentID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(
      type({ BatchPaymentID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
