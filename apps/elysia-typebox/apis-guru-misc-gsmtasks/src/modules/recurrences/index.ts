import { Elysia, t } from 'elysia'
import {
  PatchedRecurrenceSchema,
  RecurrenceSchema,
  TimezoneEnumSchema,
} from '../../components/schemas'
import { RecurrencesModel } from './model'

export const recurrences = new Elysia()
  .model({
    PatchedRecurrence: PatchedRecurrenceSchema,
    Recurrence: RecurrenceSchema,
    TimezoneEnum: TimezoneEnumSchema,
  })
  .get('/recurrences', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecurrencesModel.recurrences_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['recurrences'],
      operationId: 'recurrences_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/recurrences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Recurrence',
    response: { 201: t.Void() },
    detail: {
      tags: ['recurrences'],
      operationId: 'recurrences_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/recurrences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecurrencesModel.recurrences_retrieveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['recurrences'],
      operationId: 'recurrences_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/recurrences/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecurrencesModel.recurrences_updateParams,
    body: 'Recurrence',
    response: { 200: t.Void() },
    detail: {
      tags: ['recurrences'],
      operationId: 'recurrences_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/recurrences/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RecurrencesModel.recurrences_partial_updateParams,
    body: 'PatchedRecurrence',
    response: { 200: t.Void() },
    detail: {
      tags: ['recurrences'],
      operationId: 'recurrences_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
