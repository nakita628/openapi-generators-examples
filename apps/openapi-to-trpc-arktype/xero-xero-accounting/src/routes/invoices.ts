import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  InvoiceSchema,
  InvoicesSchema,
  OnlineInvoicesSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const InvoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'IDs?': 'string.uuid[]',
        'InvoiceNumbers?': 'string[]',
        'ContactIDs?': 'string.uuid[]',
        'Statuses?': 'string[]',
        'page?': 'number.integer',
        'includeArchived?': 'boolean',
        'createdByMyApp?': 'boolean',
        'unitdp?': 'number.integer',
        'summaryOnly?': 'boolean',
        'pageSize?': 'number.integer',
        'searchTerm?': 'string',
      }),
    )
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoices: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'allowBackorders?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Invoices?': type(InvoiceSchema).array(),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'allowBackorders?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Invoices?': type(InvoiceSchema).array(),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceID: t.procedure
    .input(type({ InvoiceID: 'string.uuid', 'unitdp?': 'number.integer' }))
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceID: t.procedure
    .input(
      type({
        InvoiceID: 'string.uuid',
        'unitdp?': 'number.integer',
        'allowBackorders?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Invoices?': type(InvoiceSchema).array(),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDPdf: t.procedure.input(type({ InvoiceID: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInvoicesInvoiceIDAttachments: t.procedure
    .input(type({ InvoiceID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsAttachmentID: t.procedure
    .input(type({ InvoiceID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(type({ InvoiceID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(type({ InvoiceID: 'string.uuid', FileName: 'string', 'IncludeOnline?': 'boolean' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(type({ InvoiceID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDOnlineInvoice: t.procedure
    .input(type({ InvoiceID: 'string.uuid' }))
    .output(OnlineInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDEmail: t.procedure
    .input(
      type({
        InvoiceID: 'string.uuid',
        'Status?': type('string').describe(
          'Need at least one field to create an empty JSON payload',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDHistory: t.procedure
    .input(type({ InvoiceID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDHistory: t.procedure
    .input(type({ InvoiceID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }))
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
