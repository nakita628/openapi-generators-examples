import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  AccountsPayableSchema,
  AccountsReceivableSchema,
  AddressSchema,
  AllocationSchema,
  AllocationsSchema,
  AttachmentSchema,
  AttachmentsSchema,
  BalancesSchema,
  BatchPaymentSchema,
  BatchPaymentDetailsSchema,
  BillSchema,
  BrandingThemeSchema,
  ContactSchema,
  ContactGroupSchema,
  ContactPersonSchema,
  CreditNoteSchema,
  CreditNotesSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  InvoiceSchema,
  InvoiceAddressSchema,
  LineAmountTypesSchema,
  LineItemSchema,
  LineItemItemSchema,
  LineItemTrackingSchema,
  OverpaymentSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  PrepaymentSchema,
  SalesTrackingCategorySchema,
  TaxBreakdownComponentSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { CreditnotesModel } from './model'

export const creditnotes = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    AccountsPayable: AccountsPayableSchema,
    AccountsReceivable: AccountsReceivableSchema,
    Address: AddressSchema,
    Allocation: AllocationSchema,
    Allocations: AllocationsSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    Balances: BalancesSchema,
    BatchPayment: BatchPaymentSchema,
    BatchPaymentDetails: BatchPaymentDetailsSchema,
    Bill: BillSchema,
    BrandingTheme: BrandingThemeSchema,
    Contact: ContactSchema,
    ContactGroup: ContactGroupSchema,
    ContactPerson: ContactPersonSchema,
    CreditNote: CreditNoteSchema,
    CreditNotes: CreditNotesSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    Invoice: InvoiceSchema,
    InvoiceAddress: InvoiceAddressSchema,
    LineAmountTypes: LineAmountTypesSchema,
    LineItem: LineItemSchema,
    LineItemItem: LineItemItemSchema,
    LineItemTracking: LineItemTrackingSchema,
    Overpayment: OverpaymentSchema,
    Pagination: PaginationSchema,
    Payment: PaymentSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    Prepayment: PrepaymentSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/CreditNotes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CreditnotesModel.getCreditNotesQuery,
    headers: CreditnotesModel.getCreditNotesHeaders,
    response: { 200: 'CreditNotes' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves any credit notes',
      operationId: 'getCreditNotes',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/CreditNotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: CreditnotesModel.createCreditNotesQuery,
    headers: CreditnotesModel.createCreditNotesHeaders,
    body: 'CreditNotes',
    response: { 200: 'CreditNotes', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a new credit note',
      operationId: 'createCreditNotes',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/CreditNotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: CreditnotesModel.updateOrCreateCreditNotesQuery,
    headers: CreditnotesModel.updateOrCreateCreditNotesHeaders,
    body: 'CreditNotes',
    response: { 200: 'CreditNotes', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more credit notes',
      operationId: 'updateOrCreateCreditNotes',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/CreditNotes/:CreditNoteID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.getCreditNoteParams,
    query: CreditnotesModel.getCreditNoteQuery,
    headers: CreditnotesModel.getCreditNoteHeaders,
    response: { 200: 'CreditNotes' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific credit note using a unique credit note Id',
      operationId: 'getCreditNote',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/CreditNotes/:CreditNoteID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.updateCreditNoteParams,
    query: CreditnotesModel.updateCreditNoteQuery,
    headers: CreditnotesModel.updateCreditNoteHeaders,
    body: 'CreditNotes',
    response: { 200: 'CreditNotes', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific credit note',
      operationId: 'updateCreditNote',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/CreditNotes/:CreditNoteID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.getCreditNoteAttachmentsParams,
    headers: CreditnotesModel.getCreditNoteAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific credit notes',
      operationId: 'getCreditNoteAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/CreditNotes/:CreditNoteID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.getCreditNoteAttachmentByIdParams,
    headers: CreditnotesModel.getCreditNoteAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific credit note using a unique attachment Id',
      operationId: 'getCreditNoteAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/CreditNotes/:CreditNoteID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.getCreditNoteAttachmentByFileNameParams,
    headers: CreditnotesModel.getCreditNoteAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment on a specific credit note by file name',
      operationId: 'getCreditNoteAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put(
    '/CreditNotes/:CreditNoteID/Attachments/:AttachmentID',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: CreditnotesModel.createCreditNoteAttachmentByFileNameParams,
      query: CreditnotesModel.createCreditNoteAttachmentByFileNameQuery,
      headers: CreditnotesModel.createCreditNoteAttachmentByFileNameHeaders,
      body: CreditnotesModel.createCreditNoteAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Creates an attachment for a specific credit note',
        operationId: 'createCreditNoteAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .post('/CreditNotes/:CreditNoteID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.updateCreditNoteAttachmentByFileNameParams,
    headers: CreditnotesModel.updateCreditNoteAttachmentByFileNameHeaders,
    body: CreditnotesModel.updateCreditNoteAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates attachments on a specific credit note by file name',
      operationId: 'updateCreditNoteAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .get('/CreditNotes/:CreditNoteID/pdf', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.getCreditNoteAsPdfParams,
    headers: CreditnotesModel.getCreditNoteAsPdfHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves credit notes as PDF files',
      operationId: 'getCreditNoteAsPdf',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/CreditNotes/:CreditNoteID/Allocations', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.createCreditNoteAllocationParams,
    query: CreditnotesModel.createCreditNoteAllocationQuery,
    headers: CreditnotesModel.createCreditNoteAllocationHeaders,
    body: 'Allocations',
    response: { 200: 'Allocations', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates allocation for a specific credit note',
      operationId: 'createCreditNoteAllocation',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .delete('/CreditNotes/:CreditNoteID/Allocations/:AllocationID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.deleteCreditNoteAllocationsParams,
    headers: CreditnotesModel.deleteCreditNoteAllocationsHeaders,
    response: { 200: 'Allocation' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes an Allocation from a Credit Note',
      operationId: 'deleteCreditNoteAllocations',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/CreditNotes/:CreditNoteID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.getCreditNoteHistoryParams,
    headers: CreditnotesModel.getCreditNoteHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific credit note',
      operationId: 'getCreditNoteHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/CreditNotes/:CreditNoteID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CreditnotesModel.createCreditNoteHistoryParams,
    headers: CreditnotesModel.createCreditNoteHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific credit note',
      operationId: 'createCreditNoteHistory',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
