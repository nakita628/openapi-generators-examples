import { Elysia, t } from 'elysia'
import {
  AccountsPayableSchema,
  AccountsReceivableSchema,
  AddressSchema,
  AttachmentSchema,
  BalancesSchema,
  BatchPaymentDetailsSchema,
  BillSchema,
  BrandingThemeSchema,
  ContactSchema,
  ContactGroupSchema,
  ContactGroupsSchema,
  ContactPersonSchema,
  ContactsSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  PaginationSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  SalesTrackingCategorySchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ContactgroupsModel } from './model'

export const contactgroups = new Elysia()
  .model({
    AccountsPayable: AccountsPayableSchema,
    AccountsReceivable: AccountsReceivableSchema,
    Address: AddressSchema,
    Attachment: AttachmentSchema,
    Balances: BalancesSchema,
    BatchPaymentDetails: BatchPaymentDetailsSchema,
    Bill: BillSchema,
    BrandingTheme: BrandingThemeSchema,
    Contact: ContactSchema,
    ContactGroup: ContactGroupSchema,
    ContactGroups: ContactGroupsSchema,
    ContactPerson: ContactPersonSchema,
    Contacts: ContactsSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/ContactGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ContactgroupsModel.getContactGroupsQuery,
    headers: ContactgroupsModel.getContactGroupsHeaders,
    response: { 200: 'ContactGroups' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves the contact Id and name of each contact group',
      operationId: 'getContactGroups',
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
    },
  })
  .put('/ContactGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactgroupsModel.createContactGroupHeaders,
    body: 'ContactGroups',
    response: { 200: 'ContactGroups', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a contact group',
      operationId: 'createContactGroup',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .get('/ContactGroups/:ContactGroupID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactgroupsModel.getContactGroupParams,
    headers: ContactgroupsModel.getContactGroupHeaders,
    response: { 200: 'ContactGroups' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific contact group by using a unique contact group Id',
      operationId: 'getContactGroup',
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
    },
  })
  .post('/ContactGroups/:ContactGroupID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactgroupsModel.updateContactGroupParams,
    headers: ContactgroupsModel.updateContactGroupHeaders,
    body: 'ContactGroups',
    response: { 200: 'ContactGroups', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific contact group',
      operationId: 'updateContactGroup',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .put('/ContactGroups/:ContactGroupID/Contacts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactgroupsModel.createContactGroupContactsParams,
    headers: ContactgroupsModel.createContactGroupContactsHeaders,
    body: 'Contacts',
    response: { 200: 'Contacts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates contacts to a specific contact group',
      operationId: 'createContactGroupContacts',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .delete('/ContactGroups/:ContactGroupID/Contacts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactgroupsModel.deleteContactGroupContactsParams,
    headers: ContactgroupsModel.deleteContactGroupContactsHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes all contacts from a specific contact group',
      operationId: 'deleteContactGroupContacts',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
  .delete('/ContactGroups/:ContactGroupID/Contacts/:ContactID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactgroupsModel.deleteContactGroupContactParams,
    headers: ContactgroupsModel.deleteContactGroupContactHeaders,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a specific contact from a contact group using a unique contact Id',
      operationId: 'deleteContactGroupContact',
      security: [{ OAuth2: ['accounting.contacts'] }],
    },
  })
