import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  BankTransactionSchema,
  BankTransactionsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const BankTransactionsRouter = t.router({
  getBankTransactions: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'unitdp?': 'number.integer',
        'pageSize?': 'number.integer',
        'References?': 'string[]',
      }),
    )
    .output(BankTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransactions: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'BankTransactions?': type(BankTransactionSchema).array(),
      }),
    )
    .output(BankTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransactions: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'BankTransactions?': type(BankTransactionSchema).array(),
      }),
    )
    .output(BankTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionID: t.procedure
    .input(type({ BankTransactionID: 'string.uuid', 'unitdp?': 'number.integer' }))
    .output(BankTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransactionsBankTransactionID: t.procedure
    .input(
      type({
        BankTransactionID: 'string.uuid',
        'unitdp?': 'number.integer',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'BankTransactions?': type(BankTransactionSchema).array(),
      }),
    )
    .output(BankTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDAttachments: t.procedure
    .input(type({ BankTransactionID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDAttachmentsAttachmentID: t.procedure
    .input(type({ BankTransactionID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDAttachmentsFileName: t.procedure
    .input(type({ BankTransactionID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransactionsBankTransactionIDAttachmentsFileName: t.procedure
    .input(type({ BankTransactionID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransactionsBankTransactionIDAttachmentsFileName: t.procedure
    .input(type({ BankTransactionID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDHistory: t.procedure
    .input(type({ BankTransactionID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransactionsBankTransactionIDHistory: t.procedure
    .input(
      type({
        BankTransactionID: 'string.uuid',
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
