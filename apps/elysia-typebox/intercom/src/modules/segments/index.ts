import { Elysia } from 'elysia'
import { ErrorSchema, SegmentSchema, SegmentListSchema } from '../../components/schemas'
import { SegmentsModel } from './model'

export const segments = new Elysia()
  .model({ Error: ErrorSchema, Segment: SegmentSchema, SegmentList: SegmentListSchema })
  .get('/segments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SegmentsModel.listSegmentsQuery,
    headers: SegmentsModel.listSegmentsHeaders,
    response: { 200: 'SegmentList', 401: 'Error' },
    detail: {
      tags: ['Segments'],
      summary: 'List all segments',
      description:
        'You can fetch a list of all segments.\n\nSegment names are returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      operationId: 'listSegments',
    },
  })
  .get('/segments/:segment_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.retrieveSegmentParams,
    query: SegmentsModel.retrieveSegmentQuery,
    headers: SegmentsModel.retrieveSegmentHeaders,
    response: { 200: 'Segment', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Segments'],
      summary: 'Retrieve a segment',
      description:
        'You can fetch the details of a single segment.\n\nThe segment name is returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      operationId: 'retrieveSegment',
    },
  })
