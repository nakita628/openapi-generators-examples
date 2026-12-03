import { Elysia, t } from 'elysia'
import {
  MediaSegmentDtoSchema,
  MediaSegmentDtoQueryResultSchema,
  MediaSegmentTypeSchema,
  ProblemDetailsSchema,
} from '../../components/schemas'
import { MediasegmentsModel } from './model'

export const mediasegments = new Elysia()
  .model({
    MediaSegmentDto: MediaSegmentDtoSchema,
    MediaSegmentDtoQueryResult: MediaSegmentDtoQueryResultSchema,
    MediaSegmentType: MediaSegmentTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .get('/MediaSegments/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MediasegmentsModel.GetItemSegmentsParams,
    query: MediasegmentsModel.GetItemSegmentsQuery,
    response: {
      200: 'MediaSegmentDtoQueryResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['MediaSegment'],
      summary: 'Gets all media segments based on an itemId.',
      operationId: 'GetItemSegments',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
