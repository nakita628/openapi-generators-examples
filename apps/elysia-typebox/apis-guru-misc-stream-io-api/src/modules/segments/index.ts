import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CampaignSortSchema,
  CampaignSortFieldSchema,
  CreateSegmentRequestSchema,
  CreateSegmentResponseSchema,
  DeleteSegmentResponseSchema,
  QuerySegmentsRequestSchema,
  QuerySegmentsResponseSchema,
  SegmentSchema,
  SegmentDataRequestSchema,
  SegmentUpdateableFieldsRequestSchema,
  UpdateSegmentRequestSchema,
  UpdateSegmentResponseSchema,
} from '../../components/schemas'
import { SegmentsModel } from './model'

export const segments = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CampaignSort: CampaignSortSchema,
    CampaignSortField: CampaignSortFieldSchema,
    CreateSegmentRequest: CreateSegmentRequestSchema,
    CreateSegmentResponse: CreateSegmentResponseSchema,
    DeleteSegmentResponse: DeleteSegmentResponseSchema,
    QuerySegmentsRequest: QuerySegmentsRequestSchema,
    QuerySegmentsResponse: QuerySegmentsResponseSchema,
    Segment: SegmentSchema,
    SegmentDataRequest: SegmentDataRequestSchema,
    SegmentUpdateableFieldsRequest: SegmentUpdateableFieldsRequestSchema,
    UpdateSegmentRequest: UpdateSegmentRequestSchema,
    UpdateSegmentResponse: UpdateSegmentResponseSchema,
  })
  .get('/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: SegmentsModel.QuerySegmentsQuery,
    response: { 200: 'QuerySegmentsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Campaigns'],
      summary: 'Query segments',
      description: 'Query segments',
      operationId: 'QuerySegments',
    },
  })
  .post('/segments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSegmentRequest',
    response: { 201: 'CreateSegmentResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Campaigns'],
      summary: 'Create segment',
      description: 'Create a segment',
      operationId: 'CreateSegment',
    },
  })
  .put('/segments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.UpdateSegmentParams,
    body: 'UpdateSegmentRequest',
    response: { 201: 'UpdateSegmentResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Campaigns'],
      summary: 'Update segment',
      description: 'Update an existing segment',
      operationId: 'UpdateSegment',
    },
  })
  .delete('/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.DeleteSegmentParams,
    response: { 200: 'DeleteSegmentResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Campaigns'],
      summary: 'Delete segment',
      description: 'Delete a segment',
      operationId: 'DeleteSegment',
    },
  })
