import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  AttachmentSchema,
  AttachmentsSchema,
  BankTransferSchema,
  BankTransferDeleteSchema,
  BankTransferDeleteByUrlParamSchema,
  BankTransfersSchema,
  BankTransfersDeleteSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  TrackingReferenceSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { BanktransfersModel } from './model'

export const banktransfers = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    BankTransfer: BankTransferSchema,
    BankTransferDelete: BankTransferDeleteSchema,
    BankTransferDeleteByUrlParam: BankTransferDeleteByUrlParamSchema,
    BankTransfers: BankTransfersSchema,
    BankTransfersDelete: BankTransfersDeleteSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    TrackingReference: TrackingReferenceSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/BankTransfers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BanktransfersModel.getBankTransfersQuery,
    headers: BanktransfersModel.getBankTransfersHeaders,
    response: { 200: 'BankTransfers' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves all bank transfers',
      operationId: 'getBankTransfers',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/BankTransfers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BanktransfersModel.createBankTransferHeaders,
    body: 'BankTransfers',
    response: { 200: 'BankTransfers', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a bank transfer',
      operationId: 'createBankTransfer',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/BankTransfers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BanktransfersModel.deleteBankTransfersQuery,
    headers: BanktransfersModel.deleteBankTransfersHeaders,
    body: 'BankTransfersDelete',
    response: { 200: 'BankTransfers', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes one or more bank transfers',
      operationId: 'deleteBankTransfers',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/BankTransfers/:BankTransferID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.getBankTransferParams,
    headers: BanktransfersModel.getBankTransferHeaders,
    response: { 200: 'BankTransfers' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves specific bank transfers by using a unique bank transfer Id',
      operationId: 'getBankTransfer',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/BankTransfers/:BankTransferID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.deleteBankTransferParams,
    headers: BanktransfersModel.deleteBankTransferHeaders,
    body: 'BankTransferDeleteByUrlParam',
    response: { 200: 'BankTransfers', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a specific bank transfer',
      operationId: 'deleteBankTransfer',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/BankTransfers/:BankTransferID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.getBankTransferAttachmentsParams,
    headers: BanktransfersModel.getBankTransferAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments from a specific bank transfer',
      operationId: 'getBankTransferAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/BankTransfers/:BankTransferID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.getBankTransferAttachmentByIdParams,
    headers: BanktransfersModel.getBankTransferAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific bank transfer using a unique attachment ID',
      operationId: 'getBankTransferAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/BankTransfers/:BankTransferID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.getBankTransferAttachmentByFileNameParams,
    headers: BanktransfersModel.getBankTransferAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment on a specific bank transfer by file name',
      operationId: 'getBankTransferAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put(
    '/BankTransfers/:BankTransferID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: BanktransfersModel.createBankTransferAttachmentByFileNameParams,
      headers: BanktransfersModel.createBankTransferAttachmentByFileNameHeaders,
      body: BanktransfersModel.createBankTransferAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        operationId: 'createBankTransferAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .post(
    '/BankTransfers/:BankTransferID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: BanktransfersModel.updateBankTransferAttachmentByFileNameParams,
      headers: BanktransfersModel.updateBankTransferAttachmentByFileNameHeaders,
      body: BanktransfersModel.updateBankTransferAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        operationId: 'updateBankTransferAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .get('/BankTransfers/:BankTransferID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.getBankTransferHistoryParams,
    headers: BanktransfersModel.getBankTransferHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history from a specific bank transfer using a unique bank transfer Id',
      operationId: 'getBankTransferHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/BankTransfers/:BankTransferID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BanktransfersModel.createBankTransferHistoryRecordParams,
    headers: BanktransfersModel.createBankTransferHistoryRecordHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific bank transfer',
      operationId: 'createBankTransferHistoryRecord',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
