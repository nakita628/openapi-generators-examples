import { t, type UnwrapSchema } from 'elysia'

export const PurchaseordersModel = {
  getPurchaseOrdersQuery: t.Object({
    Status: t.Optional(
      t.UnionEnum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED'], {
        default: undefined,
      }),
    ),
    DateFrom: t.Optional(t.String()),
    DateTo: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPurchaseOrdersHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createPurchaseOrdersQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  createPurchaseOrdersHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreatePurchaseOrdersQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  updateOrCreatePurchaseOrdersHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPurchaseOrderAsPdfParams: t.Object({ PurchaseOrderNumber: t.String({ format: 'uuid' }) }),
  getPurchaseOrderAsPdfHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getPurchaseOrderParams: t.Object({ PurchaseOrderNumber: t.String({ format: 'uuid' }) }),
  getPurchaseOrderHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updatePurchaseOrderParams: t.Object({ PurchaseOrderNumber: t.String({ format: 'uuid' }) }),
  updatePurchaseOrderHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPurchaseOrderByNumberParams: t.Object({ PurchaseOrderNumber: t.String() }),
  getPurchaseOrderByNumberHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getPurchaseOrderHistoryParams: t.Object({ PurchaseOrderNumber: t.String({ format: 'uuid' }) }),
  getPurchaseOrderHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPurchaseOrderHistoryParams: t.Object({ PurchaseOrderNumber: t.String({ format: 'uuid' }) }),
  createPurchaseOrderHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPurchaseOrderAttachmentsParams: t.Object({
    PurchaseOrderNumber: t.String({ format: 'uuid' }),
  }),
  getPurchaseOrderAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getPurchaseOrderAttachmentByIdParams: t.Object({
    PurchaseOrderNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getPurchaseOrderAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getPurchaseOrderAttachmentByFileNameParams: t.Object({
    PurchaseOrderNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getPurchaseOrderAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createPurchaseOrderAttachmentByFileNameParams: t.Object({
    PurchaseOrderNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createPurchaseOrderAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createPurchaseOrderAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updatePurchaseOrderAttachmentByFileNameParams: t.Object({
    PurchaseOrderNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updatePurchaseOrderAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updatePurchaseOrderAttachmentByFileNameBody: t.String({ format: 'byte' }),
} as const

export type PurchaseordersModel = {
  [k in keyof typeof PurchaseordersModel]: UnwrapSchema<(typeof PurchaseordersModel)[k]>
}
