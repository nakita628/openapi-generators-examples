import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  QuoteSchema,
  QuotesSchema,
} from '../components'

const t = initTRPC.create()

export const QuotesRouter = t.router({
  getQuotes: t.procedure
    .input(
      type({
        'DateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'DateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ExpiryDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ExpiryDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ContactID?': 'string.uuid',
        'Status?': 'string',
        'page?': 'number.integer',
        'order?': 'string',
        'QuoteNumber?': 'string',
      }),
    )
    .output(QuotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotes: t.procedure
    .input(type({ 'summarizeErrors?': 'boolean', 'Quotes?': type(QuoteSchema).array() }))
    .output(QuotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotes: t.procedure
    .input(type({ 'summarizeErrors?': 'boolean', 'Quotes?': type(QuoteSchema).array() }))
    .output(QuotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteID: t.procedure
    .input(type({ QuoteID: 'string.uuid' }))
    .output(QuotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteID: t.procedure
    .input(type({ QuoteID: 'string.uuid', 'Quotes?': type(QuoteSchema).array() }))
    .output(QuotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDHistory: t.procedure
    .input(type({ QuoteID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIDHistory: t.procedure
    .input(type({ QuoteID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }))
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDPdf: t.procedure.input(type({ QuoteID: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuotesQuoteIDAttachments: t.procedure
    .input(type({ QuoteID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDAttachmentsAttachmentID: t.procedure
    .input(type({ QuoteID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDAttachmentsFileName: t.procedure
    .input(type({ QuoteID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIDAttachmentsFileName: t.procedure
    .input(type({ QuoteID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIDAttachmentsFileName: t.procedure
    .input(type({ QuoteID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
