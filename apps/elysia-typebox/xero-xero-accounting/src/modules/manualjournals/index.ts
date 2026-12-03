import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  AttachmentsSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  LineAmountTypesSchema,
  ManualJournalSchema,
  ManualJournalLineSchema,
  ManualJournalsSchema,
  PaginationSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ManualjournalsModel } from './model'

export const manualjournals = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    LineAmountTypes: LineAmountTypesSchema,
    ManualJournal: ManualJournalSchema,
    ManualJournalLine: ManualJournalLineSchema,
    ManualJournals: ManualJournalsSchema,
    Pagination: PaginationSchema,
    TrackingCategory: TrackingCategorySchema,
    TrackingOption: TrackingOptionSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/ManualJournals', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ManualjournalsModel.getManualJournalsQuery,
    headers: ManualjournalsModel.getManualJournalsHeaders,
    response: { 200: 'ManualJournals' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves manual journals',
      operationId: 'getManualJournals',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/ManualJournals', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ManualjournalsModel.createManualJournalsQuery,
    headers: ManualjournalsModel.createManualJournalsHeaders,
    body: 'ManualJournals',
    response: { 200: 'ManualJournals', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more manual journals',
      operationId: 'createManualJournals',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/ManualJournals', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ManualjournalsModel.updateOrCreateManualJournalsQuery,
    headers: ManualjournalsModel.updateOrCreateManualJournalsHeaders,
    body: 'ManualJournals',
    response: { 200: 'ManualJournals', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates a single manual journal',
      operationId: 'updateOrCreateManualJournals',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/ManualJournals/:ManualJournalID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.getManualJournalParams,
    headers: ManualjournalsModel.getManualJournalHeaders,
    response: { 200: 'ManualJournals' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific manual journal',
      operationId: 'getManualJournal',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/ManualJournals/:ManualJournalID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.updateManualJournalParams,
    headers: ManualjournalsModel.updateManualJournalHeaders,
    body: 'ManualJournals',
    response: { 200: 'ManualJournals', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific manual journal',
      operationId: 'updateManualJournal',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/ManualJournals/:ManualJournalID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.getManualJournalAttachmentsParams,
    headers: ManualjournalsModel.getManualJournalAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachment for a specific manual journal',
      operationId: 'getManualJournalAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/ManualJournals/:ManualJournalID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.getManualJournalAttachmentByIdParams,
    headers: ManualjournalsModel.getManualJournalAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Allows you to retrieve a specific attachment from a specific manual journal using a unique attachment Id',
      operationId: 'getManualJournalAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/ManualJournals/:ManualJournalID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.getManualJournalAttachmentByFileNameParams,
    headers: ManualjournalsModel.getManualJournalAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific manual journal by file name',
      operationId: 'getManualJournalAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put(
    '/ManualJournals/:ManualJournalID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ManualjournalsModel.createManualJournalAttachmentByFileNameParams,
      headers: ManualjournalsModel.createManualJournalAttachmentByFileNameHeaders,
      body: ManualjournalsModel.createManualJournalAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Creates a specific attachment for a specific manual journal by file name',
        operationId: 'createManualJournalAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .post(
    '/ManualJournals/:ManualJournalID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ManualjournalsModel.updateManualJournalAttachmentByFileNameParams,
      headers: ManualjournalsModel.updateManualJournalAttachmentByFileNameHeaders,
      body: ManualjournalsModel.updateManualJournalAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Updates a specific attachment from a specific manual journal by file name',
        operationId: 'updateManualJournalAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .get('/ManualJournals/:ManualJournalID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.getManualJournalsHistoryParams,
    headers: ManualjournalsModel.getManualJournalsHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history for a specific manual journal',
      operationId: 'getManualJournalsHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/ManualJournals/:ManualJournalID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ManualjournalsModel.createManualJournalHistoryRecordParams,
    headers: ManualjournalsModel.createManualJournalHistoryRecordHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific manual journal',
      operationId: 'createManualJournalHistoryRecord',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
