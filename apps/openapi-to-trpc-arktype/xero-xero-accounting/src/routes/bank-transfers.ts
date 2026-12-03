import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  BankTransferDeleteSchema,
  BankTransfersSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const BankTransfersRouter = t.router({
  getBankTransfers: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'includeDeleted?': 'boolean' }))
    .output(BankTransfersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfers: t.procedure
    .input(BankTransfersSchema)
    .output(BankTransfersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfers: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'BankTransfers?': type(BankTransferDeleteSchema).array(),
      }),
    )
    .output(BankTransfersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferID: t.procedure
    .input(type({ BankTransferID: 'string.uuid' }))
    .output(BankTransfersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfersBankTransferID: t.procedure
    .input(
      type({
        BankTransferID: 'string.uuid',
        Status: type('string').describe('The status of the bank transfer.'),
      }),
    )
    .output(BankTransfersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachments: t.procedure
    .input(type({ BankTransferID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachmentsAttachmentID: t.procedure
    .input(type({ BankTransferID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(type({ BankTransferID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(type({ BankTransferID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(type({ BankTransferID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDHistory: t.procedure
    .input(type({ BankTransferID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfersBankTransferIDHistory: t.procedure
    .input(
      type({ BankTransferID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
