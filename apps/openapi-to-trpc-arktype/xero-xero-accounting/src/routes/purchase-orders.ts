import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const PurchaseOrdersRouter = t.router({
  getPurchaseOrders: t.procedure
    .input(
      type({
        'Status?': "'DRAFT' | 'SUBMITTED' | 'AUTHORISED' | 'BILLED' | 'DELETED'",
        'DateFrom?': 'string',
        'DateTo?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(PurchaseOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrders: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'PurchaseOrders?': type(PurchaseOrderSchema).array(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrders: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'PurchaseOrders?': type(PurchaseOrderSchema).array(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDPdf: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderID: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid' }))
    .output(PurchaseOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrdersPurchaseOrderID: t.procedure
    .input(
      type({
        PurchaseOrderID: 'string.uuid',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'PurchaseOrders?': type(PurchaseOrderSchema).array(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderNumber: t.procedure
    .input(type({ PurchaseOrderNumber: 'string' }))
    .output(PurchaseOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDHistory: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrdersPurchaseOrderIDHistory: t.procedure
    .input(
      type({
        PurchaseOrderID: 'string.uuid',
        'HistoryRecords?': type(HistoryRecordSchema).array(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachments: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(type({ PurchaseOrderID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
