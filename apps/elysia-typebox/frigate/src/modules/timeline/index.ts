import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { TimelineModel } from './model'

export const timeline = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/timeline', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimelineModel.timeline_timeline_getQuery,
    response: { 200: TimelineModel.timeline_timeline_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['App'],
      summary: 'Timeline',
      description: '**Access:** Any authenticated user.',
      operationId: 'timeline_timeline_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/timeline/hourly', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimelineModel.hourly_timeline_timeline_hourly_getQuery,
    response: {
      200: TimelineModel.hourly_timeline_timeline_hourly_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Hourly Timeline',
      description: '**Access:** Any authenticated user.\n\nGet hourly summary for timeline.',
      operationId: 'hourly_timeline_timeline_hourly_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
