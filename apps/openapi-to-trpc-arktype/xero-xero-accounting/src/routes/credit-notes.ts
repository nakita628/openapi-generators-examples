import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationSchema,
  AllocationsSchema,
  AttachmentsSchema,
  CreditNoteSchema,
  CreditNotesSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const CreditNotesRouter = t.router({
  getCreditNotes: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'unitdp?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(CreditNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotes: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'CreditNotes?': type(CreditNoteSchema).array(),
      }),
    )
    .output(CreditNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotes: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'CreditNotes?': type(CreditNoteSchema).array(),
      }),
    )
    .output(CreditNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteID: t.procedure
    .input(type({ CreditNoteID: 'string.uuid', 'unitdp?': 'number.integer' }))
    .output(CreditNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteID: t.procedure
    .input(
      type({
        CreditNoteID: 'string.uuid',
        'unitdp?': 'number.integer',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'CreditNotes?': type(CreditNoteSchema).array(),
      }),
    )
    .output(CreditNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDAttachments: t.procedure
    .input(type({ CreditNoteID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDAttachmentsAttachmentID: t.procedure
    .input(type({ CreditNoteID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDAttachmentsFileName: t.procedure
    .input(type({ CreditNoteID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesCreditNoteIDAttachmentsFileName: t.procedure
    .input(type({ CreditNoteID: 'string.uuid', FileName: 'string', 'IncludeOnline?': 'boolean' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIDAttachmentsFileName: t.procedure
    .input(type({ CreditNoteID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDPdf: t.procedure
    .input(type({ CreditNoteID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesCreditNoteIDAllocations: t.procedure
    .input(
      type({
        CreditNoteID: 'string.uuid',
        'summarizeErrors?': 'boolean',
        'Allocations?': type(AllocationSchema).array(),
      }),
    )
    .output(AllocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCreditNotesCreditNoteIDAllocationsAllocationID: t.procedure
    .input(type({ CreditNoteID: 'string.uuid', AllocationID: 'string.uuid' }))
    .output(AllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDHistory: t.procedure
    .input(type({ CreditNoteID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesCreditNoteIDHistory: t.procedure
    .input(
      type({ CreditNoteID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
