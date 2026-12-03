import { Elysia } from 'elysia'
import {
  AccountTypeSchema,
  JournalSchema,
  JournalLineSchema,
  JournalsSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { JournalsModel } from './model'

export const journals = new Elysia()
  .model({
    AccountType: AccountTypeSchema,
    Journal: JournalSchema,
    JournalLine: JournalLineSchema,
    Journals: JournalsSchema,
    TrackingCategory: TrackingCategorySchema,
    TrackingOption: TrackingOptionSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Journals', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: JournalsModel.getJournalsQuery,
    headers: JournalsModel.getJournalsHeaders,
    response: { 200: 'Journals' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves journals',
      operationId: 'getJournals',
      security: [{ OAuth2: ['accounting.journals.read'] }],
    },
  })
  .get('/Journals/:JournalNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JournalsModel.getJournalParams,
    headers: JournalsModel.getJournalHeaders,
    response: { 200: 'Journals' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific journal using a unique journal Id.',
      operationId: 'getJournal',
      security: [{ OAuth2: ['accounting.journals.read'] }],
    },
  })
  .get('/Journals/:JournalNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JournalsModel.getJournalByNumberParams,
    headers: JournalsModel.getJournalByNumberHeaders,
    response: { 200: 'Journals' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific journal using a unique journal number.',
      operationId: 'getJournalByNumber',
      security: [{ OAuth2: ['accounting.journals.read'] }],
    },
  })
