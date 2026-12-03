import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentsSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const PaymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPayments: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Payments?': type(PaymentSchema).array(),
      }),
    )
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayments: t.procedure
    .input(PaymentSchema)
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentID: t.procedure
    .input(type({ PaymentID: 'string.uuid' }))
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentID: t.procedure
    .input(
      type({
        PaymentID: 'string.uuid',
        Status: type('string').describe('The status of the payment.'),
      }),
    )
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentIDHistory: t.procedure
    .input(type({ PaymentID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentsPaymentIDHistory: t.procedure
    .input(type({ PaymentID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }))
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
