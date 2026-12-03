import { Elysia, t } from 'elysia'
import {
  AccountsPayableSchema,
  AccountsReceivableSchema,
  AddressSchema,
  AttachmentSchema,
  AttachmentsSchema,
  BalancesSchema,
  BatchPaymentDetailsSchema,
  BillSchema,
  BrandingThemeSchema,
  ContactSchema,
  ContactGroupSchema,
  ContactPersonSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  LineAmountTypesSchema,
  LineItemSchema,
  LineItemItemSchema,
  LineItemTrackingSchema,
  PaginationSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  SalesTrackingCategorySchema,
  TaxBreakdownComponentSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PurchaseordersModel } from './model'

export const purchaseorders = new Elysia()
  .model({
    AccountsPayable: AccountsPayableSchema,
    AccountsReceivable: AccountsReceivableSchema,
    Address: AddressSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    Balances: BalancesSchema,
    BatchPaymentDetails: BatchPaymentDetailsSchema,
    Bill: BillSchema,
    BrandingTheme: BrandingThemeSchema,
    Contact: ContactSchema,
    ContactGroup: ContactGroupSchema,
    ContactPerson: ContactPersonSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    LineAmountTypes: LineAmountTypesSchema,
    LineItem: LineItemSchema,
    LineItemItem: LineItemItemSchema,
    LineItemTracking: LineItemTrackingSchema,
    Pagination: PaginationSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    PurchaseOrder: PurchaseOrderSchema,
    PurchaseOrders: PurchaseOrdersSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/PurchaseOrders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PurchaseordersModel.getPurchaseOrdersQuery,
    headers: PurchaseordersModel.getPurchaseOrdersHeaders,
    response: { 200: 'PurchaseOrders' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves purchase orders',
      operationId: 'getPurchaseOrders',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/PurchaseOrders', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PurchaseordersModel.createPurchaseOrdersQuery,
    headers: PurchaseordersModel.createPurchaseOrdersHeaders,
    body: 'PurchaseOrders',
    response: { 200: 'PurchaseOrders', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more purchase orders',
      operationId: 'createPurchaseOrders',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/PurchaseOrders', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PurchaseordersModel.updateOrCreatePurchaseOrdersQuery,
    headers: PurchaseordersModel.updateOrCreatePurchaseOrdersHeaders,
    body: 'PurchaseOrders',
    response: { 200: 'PurchaseOrders', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more purchase orders',
      operationId: 'updateOrCreatePurchaseOrders',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/PurchaseOrders/:PurchaseOrderNumber/pdf', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.getPurchaseOrderAsPdfParams,
    headers: PurchaseordersModel.getPurchaseOrderAsPdfHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves specific purchase order as PDF files using a unique purchase order Id',
      operationId: 'getPurchaseOrderAsPdf',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .get('/PurchaseOrders/:PurchaseOrderNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.getPurchaseOrderParams,
    headers: PurchaseordersModel.getPurchaseOrderHeaders,
    response: { 200: 'PurchaseOrders' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific purchase order using a unique purchase order Id',
      operationId: 'getPurchaseOrder',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/PurchaseOrders/:PurchaseOrderNumber', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.updatePurchaseOrderParams,
    headers: PurchaseordersModel.updatePurchaseOrderHeaders,
    body: 'PurchaseOrders',
    response: { 200: 'PurchaseOrders', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific purchase order',
      operationId: 'updatePurchaseOrder',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/PurchaseOrders/:PurchaseOrderNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.getPurchaseOrderByNumberParams,
    headers: PurchaseordersModel.getPurchaseOrderByNumberHeaders,
    response: { 200: 'PurchaseOrders' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific purchase order using purchase order number',
      operationId: 'getPurchaseOrderByNumber',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .get('/PurchaseOrders/:PurchaseOrderNumber/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.getPurchaseOrderHistoryParams,
    headers: PurchaseordersModel.getPurchaseOrderHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific purchase order',
      operationId: 'getPurchaseOrderHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/PurchaseOrders/:PurchaseOrderNumber/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.createPurchaseOrderHistoryParams,
    headers: PurchaseordersModel.createPurchaseOrderHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific purchase orders',
      operationId: 'createPurchaseOrderHistory',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/PurchaseOrders/:PurchaseOrderNumber/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PurchaseordersModel.getPurchaseOrderAttachmentsParams,
    headers: PurchaseordersModel.getPurchaseOrderAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific purchase order',
      operationId: 'getPurchaseOrderAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get(
    '/PurchaseOrders/:PurchaseOrderNumber/Attachments/:AttachmentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: PurchaseordersModel.getPurchaseOrderAttachmentByIdParams,
      headers: PurchaseordersModel.getPurchaseOrderAttachmentByIdHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Accounting'],
        summary:
          'Retrieves specific attachment for a specific purchase order using a unique attachment Id',
        operationId: 'getPurchaseOrderAttachmentById',
        security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      },
    },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderNumber/Attachments/:AttachmentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: PurchaseordersModel.getPurchaseOrderAttachmentByFileNameParams,
      headers: PurchaseordersModel.getPurchaseOrderAttachmentByFileNameHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Accounting'],
        summary: 'Retrieves a specific attachment for a specific purchase order by filename',
        operationId: 'getPurchaseOrderAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      },
    },
  )
  .put(
    '/PurchaseOrders/:PurchaseOrderNumber/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: PurchaseordersModel.createPurchaseOrderAttachmentByFileNameParams,
      headers: PurchaseordersModel.createPurchaseOrderAttachmentByFileNameHeaders,
      body: PurchaseordersModel.createPurchaseOrderAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Creates attachment for a specific purchase order',
        operationId: 'createPurchaseOrderAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .post(
    '/PurchaseOrders/:PurchaseOrderNumber/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: PurchaseordersModel.updatePurchaseOrderAttachmentByFileNameParams,
      headers: PurchaseordersModel.updatePurchaseOrderAttachmentByFileNameHeaders,
      body: PurchaseordersModel.updatePurchaseOrderAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Updates a specific attachment for a specific purchase order by filename',
        operationId: 'updatePurchaseOrderAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
