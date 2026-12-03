import { Elysia } from 'elysia'
import {
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
} from '../../components/schemas'
import { SuppressionsModel } from './model'

export const suppressions = new Elysia()
  .model({
    BatchAddSuppressionsOptions: BatchAddSuppressionsOptionsSchema,
    BatchAddSuppressionsResponseSuccess: BatchAddSuppressionsResponseSuccessSchema,
    BatchRemoveSuppressionsOptions: BatchRemoveSuppressionsOptionsSchema,
    BatchRemoveSuppressionsResponseSuccess: BatchRemoveSuppressionsResponseSuccessSchema,
    CreateSuppressionOptions: CreateSuppressionOptionsSchema,
    CreateSuppressionResponseSuccess: CreateSuppressionResponseSuccessSchema,
    GetSuppressionResponseSuccess: GetSuppressionResponseSuccessSchema,
    ListSuppressionsResponseSuccess: ListSuppressionsResponseSuccessSchema,
    RemoveSuppressionResponseSuccess: RemoveSuppressionResponseSuccessSchema,
  })
  .get('/suppressions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SuppressionsModel.suppressionsListQuery,
    response: { 200: 'ListSuppressionsResponseSuccess' },
    detail: {
      tags: ['Suppressions'],
      summary: 'Retrieve a list of suppressions',
      operationId: 'suppressions/list',
    },
  })
  .post('/suppressions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSuppressionOptions',
    response: { 201: 'CreateSuppressionResponseSuccess' },
    detail: {
      tags: ['Suppressions'],
      summary: 'Create a suppression',
      operationId: 'suppressions/add',
    },
  })
  .post('/suppressions/batch/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchAddSuppressionsOptions',
    response: { 201: 'BatchAddSuppressionsResponseSuccess' },
    detail: {
      tags: ['Suppressions'],
      summary: 'Add up to 100 suppressions at once',
      operationId: 'suppressions/batch-add',
    },
  })
  .post('/suppressions/batch/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchRemoveSuppressionsOptions',
    response: { 200: 'BatchRemoveSuppressionsResponseSuccess' },
    detail: {
      tags: ['Suppressions'],
      summary: 'Remove up to 100 suppressions at once',
      operationId: 'suppressions/batch-remove',
    },
  })
  .get('/suppressions/:suppression', ({ params }) => { throw new Error('Not implemented') }, {
    params: SuppressionsModel.suppressionsGetParams,
    response: { 200: 'GetSuppressionResponseSuccess' },
    detail: {
      tags: ['Suppressions'],
      summary: 'Retrieve a single suppression by ID or email',
      operationId: 'suppressions/get',
    },
  })
  .delete('/suppressions/:suppression', ({ params }) => { throw new Error('Not implemented') }, {
    params: SuppressionsModel.suppressionsRemoveParams,
    response: { 200: 'RemoveSuppressionResponseSuccess' },
    detail: {
      tags: ['Suppressions'],
      summary: 'Remove a single suppression by ID or email',
      operationId: 'suppressions/remove',
    },
  })
