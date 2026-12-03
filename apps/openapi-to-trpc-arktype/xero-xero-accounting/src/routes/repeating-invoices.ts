import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  RepeatingInvoiceSchema,
  RepeatingInvoicesSchema,
} from '../components'

const t = initTRPC.create()

export const RepeatingInvoicesRouter = t.router({
  getRepeatingInvoices: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(RepeatingInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepeatingInvoices: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
      }),
    )
    .output(RepeatingInvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepeatingInvoices: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
      }),
    )
    .output(RepeatingInvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceID: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid' }))
    .output(RepeatingInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepeatingInvoicesRepeatingInvoiceID: t.procedure
    .input(
      type({
        RepeatingInvoiceID: 'string.uuid',
        'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
      }),
    )
    .output(RepeatingInvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDAttachments: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDHistory: t.procedure
    .input(type({ RepeatingInvoiceID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepeatingInvoicesRepeatingInvoiceIDHistory: t.procedure
    .input(
      type({
        RepeatingInvoiceID: 'string.uuid',
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
