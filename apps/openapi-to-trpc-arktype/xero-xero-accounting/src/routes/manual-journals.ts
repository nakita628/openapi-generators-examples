import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ManualJournalSchema,
  ManualJournalsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const ManualJournalsRouter = t.router({
  getManualJournals: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(ManualJournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournals: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'ManualJournals?': type(ManualJournalSchema).array(),
      }),
    )
    .output(ManualJournalsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournals: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'ManualJournals?': type(ManualJournalSchema).array(),
      }),
    )
    .output(ManualJournalsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalID: t.procedure
    .input(type({ ManualJournalID: 'string.uuid' }))
    .output(ManualJournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournalsManualJournalID: t.procedure
    .input(
      type({
        ManualJournalID: 'string.uuid',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'ManualJournals?': type(ManualJournalSchema).array(),
      }),
    )
    .output(ManualJournalsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachments: t.procedure
    .input(type({ ManualJournalID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachmentsAttachmentID: t.procedure
    .input(type({ ManualJournalID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(type({ ManualJournalID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(type({ ManualJournalID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(type({ ManualJournalID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDHistory: t.procedure
    .input(type({ ManualJournalID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournalsManualJournalIDHistory: t.procedure
    .input(
      type({
        ManualJournalID: 'string.uuid',
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
