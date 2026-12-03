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
  CISSettingSchema,
  CISSettingsSchema,
  ContactSchema,
  ContactGroupSchema,
  ContactPersonSchema,
  ContactsSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  SalesTrackingCategorySchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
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
    CISSetting: CISSettingSchema,
    CISSettings: CISSettingsSchema,
    Contact: ContactSchema,
    ContactGroup: ContactGroupSchema,
    ContactPerson: ContactPersonSchema,
    Contacts: ContactsSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    Pagination: PaginationSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Contacts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getContactsQuery,
    headers: ContactsModel.getContactsHeaders,
    response: { 200: 'Contacts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves all contacts in a Xero organisation',
      operationId: 'getContacts',
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
    },
  })
  .put('/Contacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.createContactsQuery,
    headers: ContactsModel.createContactsHeaders,
    body: 'Contacts',
    response: { 200: 'Contacts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates multiple contacts (bulk) in a Xero organisation',
      operationId: 'createContacts',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .post('/Contacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.updateOrCreateContactsQuery,
    headers: ContactsModel.updateOrCreateContactsHeaders,
    body: 'Contacts',
    response: { 200: 'Contacts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more contacts in a Xero organisation',
      operationId: 'updateOrCreateContacts',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .get('/Contacts/:ContactNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactByContactNumberParams,
    headers: ContactsModel.getContactByContactNumberHeaders,
    response: { 200: 'Contacts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific contact by contact number in a Xero organisation',
      operationId: 'getContactByContactNumber',
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
    },
  })
  .get('/Contacts/:ContactNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactParams,
    headers: ContactsModel.getContactHeaders,
    response: { 200: 'Contacts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific contacts in a Xero organisation using a unique contact Id',
      operationId: 'getContact',
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
    },
  })
  .post('/Contacts/:ContactNumber', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.updateContactParams,
    headers: ContactsModel.updateContactHeaders,
    body: 'Contacts',
    response: { 200: 'Contacts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific contact in a Xero organisation',
      operationId: 'updateContact',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .get('/Contacts/:ContactNumber/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactAttachmentsParams,
    headers: ContactsModel.getContactAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific contact in a Xero organisation',
      operationId: 'getContactAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Contacts/:ContactNumber/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactAttachmentByIdParams,
    headers: ContactsModel.getContactAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific contact using a unique attachment Id',
      operationId: 'getContactAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Contacts/:ContactNumber/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactAttachmentByFileNameParams,
    headers: ContactsModel.getContactAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific contact by file name',
      operationId: 'getContactAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put('/Contacts/:ContactNumber/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.createContactAttachmentByFileNameParams,
    headers: ContactsModel.createContactAttachmentByFileNameHeaders,
    body: ContactsModel.createContactAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      operationId: 'createContactAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .post('/Contacts/:ContactNumber/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.updateContactAttachmentByFileNameParams,
    headers: ContactsModel.updateContactAttachmentByFileNameHeaders,
    body: ContactsModel.updateContactAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      operationId: 'updateContactAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .get('/Contacts/:ContactNumber/CISSettings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactCISSettingsParams,
    headers: ContactsModel.getContactCISSettingsHeaders,
    response: { 200: 'CISSettings' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves CIS settings for a specific contact in a Xero organisation',
      operationId: 'getContactCISSettings',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .get('/Contacts/:ContactNumber/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactHistoryParams,
    headers: ContactsModel.getContactHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history records for a specific contact',
      operationId: 'getContactHistory',
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
    },
  })
  .put('/Contacts/:ContactNumber/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.createContactHistoryParams,
    headers: ContactsModel.createContactHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a new history record for a specific contact',
      operationId: 'createContactHistory',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
