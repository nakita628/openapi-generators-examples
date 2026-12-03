import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  AccountsSchema,
  AttachmentSchema,
  AttachmentsSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    Accounts: AccountsSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.getAccountsQuery,
    headers: AccountsModel.getAccountsHeaders,
    response: { 200: 'Accounts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves the full chart of accounts',
      operationId: 'getAccounts',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .put('/Accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.createAccountHeaders,
    body: 'Account',
    response: { 200: 'Accounts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a new chart of accounts',
      operationId: 'createAccount',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .get('/Accounts/:AccountID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountParams,
    headers: AccountsModel.getAccountHeaders,
    response: { 200: 'Accounts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a single chart of accounts by using a unique account Id',
      operationId: 'getAccount',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .post('/Accounts/:AccountID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updateAccountParams,
    headers: AccountsModel.updateAccountHeaders,
    body: 'Accounts',
    response: { 200: 'Accounts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a chart of accounts',
      operationId: 'updateAccount',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .delete('/Accounts/:AccountID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteAccountParams,
    headers: AccountsModel.deleteAccountHeaders,
    response: { 200: 'Accounts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a chart of accounts',
      operationId: 'deleteAccount',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .get('/Accounts/:AccountID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountAttachmentsParams,
    headers: AccountsModel.getAccountAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific accounts by using a unique account Id',
      operationId: 'getAccountAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Accounts/:AccountID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountAttachmentByIdParams,
    headers: AccountsModel.getAccountAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific account using a unique attachment Id',
      operationId: 'getAccountAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Accounts/:AccountID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountAttachmentByFileNameParams,
    headers: AccountsModel.getAccountAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves an attachment for a specific account by filename',
      operationId: 'getAccountAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put('/Accounts/:AccountID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.createAccountAttachmentByFileNameParams,
    headers: AccountsModel.createAccountAttachmentByFileNameHeaders,
    body: AccountsModel.createAccountAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates an attachment on a specific account',
      operationId: 'createAccountAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .post('/Accounts/:AccountID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updateAccountAttachmentByFileNameParams,
    headers: AccountsModel.updateAccountAttachmentByFileNameHeaders,
    body: AccountsModel.updateAccountAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates attachment on a specific account by filename',
      operationId: 'updateAccountAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
