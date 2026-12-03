import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ReceiptSchema,
  ReceiptsSchema,
} from '../components'

const t = initTRPC.create()

export const ReceiptsRouter = t.router({
  getReceipts: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'unitdp?': 'number.integer' }))
    .output(ReceiptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceipts: t.procedure
    .input(type({ 'unitdp?': 'number.integer', 'Receipts?': type(ReceiptSchema).array() }))
    .output(ReceiptsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptID: t.procedure
    .input(type({ ReceiptID: 'string.uuid', 'unitdp?': 'number.integer' }))
    .output(ReceiptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReceiptsReceiptID: t.procedure
    .input(
      type({
        ReceiptID: 'string.uuid',
        'unitdp?': 'number.integer',
        'Receipts?': type(ReceiptSchema).array(),
      }),
    )
    .output(ReceiptsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachments: t.procedure
    .input(type({ ReceiptID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachmentsAttachmentID: t.procedure
    .input(type({ ReceiptID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(type({ ReceiptID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(type({ ReceiptID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(type({ ReceiptID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDHistory: t.procedure
    .input(type({ ReceiptID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceiptsReceiptIDHistory: t.procedure
    .input(type({ ReceiptID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }))
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
