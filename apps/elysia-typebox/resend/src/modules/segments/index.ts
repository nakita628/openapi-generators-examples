import { Elysia } from 'elysia'
import {
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  GetSegmentResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  ListSegmentsResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
  UpdateSegmentOptionsSchema,
  UpdateSegmentResponseSuccessSchema,
} from '../../components/schemas'
import { SegmentsModel } from './model'

export const segments = new Elysia()
  .model({
    CreateSegmentOptions: CreateSegmentOptionsSchema,
    CreateSegmentResponseSuccess: CreateSegmentResponseSuccessSchema,
    GetSegmentResponseSuccess: GetSegmentResponseSuccessSchema,
    ListContactsResponseSuccess: ListContactsResponseSuccessSchema,
    ListSegmentsResponseSuccess: ListSegmentsResponseSuccessSchema,
    RemoveSegmentResponseSuccess: RemoveSegmentResponseSuccessSchema,
    UpdateSegmentOptions: UpdateSegmentOptionsSchema,
    UpdateSegmentResponseSuccess: UpdateSegmentResponseSuccessSchema,
  })
  .get('/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: SegmentsModel.segmentsListQuery,
    response: { 200: 'ListSegmentsResponseSuccess' },
    detail: {
      tags: ['Segments'],
      summary: 'Retrieve a list of segments',
      operationId: 'segments/list',
    },
  })
  .post('/segments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSegmentOptions',
    response: { 201: 'CreateSegmentResponseSuccess' },
    detail: { tags: ['Segments'], summary: 'Create a new segment', operationId: 'segments/create' },
  })
  .get('/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.segmentsGetParams,
    response: { 200: 'GetSegmentResponseSuccess' },
    detail: {
      tags: ['Segments'],
      summary: 'Retrieve a single segment',
      operationId: 'segments/get',
    },
  })
  .delete('/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.segmentsRemoveParams,
    response: { 200: 'RemoveSegmentResponseSuccess' },
    detail: {
      tags: ['Segments'],
      summary: 'Remove an existing segment',
      operationId: 'segments/remove',
    },
  })
  .patch('/segments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.segmentsUpdateParams,
    body: 'UpdateSegmentOptions',
    response: { 200: 'UpdateSegmentResponseSuccess' },
    detail: {
      tags: ['Segments'],
      summary: 'Update an existing segment',
      operationId: 'segments/update',
    },
  })
  .get('/segments/:id/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.segmentsListContactsParams,
    query: SegmentsModel.segmentsListContactsQuery,
    response: { 200: 'ListContactsResponseSuccess' },
    detail: {
      tags: ['Segments'],
      summary: 'Retrieve a list of contacts in a segment',
      operationId: 'segments/list-contacts',
    },
  })
