import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  MotionSearchMetricsResponseSchema,
  MotionSearchRequestSchema,
  MotionSearchResultSchema,
  MotionSearchStartResponseSchema,
  MotionSearchStatusResponseSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    MotionSearchMetricsResponse: MotionSearchMetricsResponseSchema,
    MotionSearchRequest: MotionSearchRequestSchema,
    MotionSearchResult: MotionSearchResultSchema,
    MotionSearchStartResponse: MotionSearchStartResponseSchema,
    MotionSearchStatusResponse: MotionSearchStatusResponseSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/:camera_name/search/motion', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SearchModel.start_motion_search__camera_name__search_motion_postParams,
    body: 'MotionSearchRequest',
    response: { 200: 'MotionSearchStartResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Motion Search'],
      summary: 'Start motion search job',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an asynchronous search for significant motion changes within\n    a user-defined Region of Interest (ROI) over a specified time range. Returns a job_id\n    that can be used to poll for results.',
      operationId: 'start_motion_search__camera_name__search_motion_post',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/:camera_name/search/motion/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      SearchModel.get_motion_search_status_endpoint__camera_name__search_motion__job_id__getParams,
    response: { 200: 'MotionSearchStatusResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Motion Search'],
      summary: 'Get motion search job status',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the status and results (if complete) of a motion search job.',
      operationId: 'get_motion_search_status_endpoint__camera_name__search_motion__job_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/:camera_name/search/motion/:job_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      SearchModel.cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_postParams,
    response: {
      200: SearchModel.cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Motion Search'],
      summary: 'Cancel motion search job',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nCancels an active motion search job if it is still processing.',
      operationId: 'cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_post',
      security: [{ frigateUserAuth: [] }],
    },
  })
