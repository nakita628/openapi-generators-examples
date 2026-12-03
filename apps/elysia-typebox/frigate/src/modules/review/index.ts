import { Elysia } from 'elysia'
import {
  DayReviewSchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  Last24HoursReviewSchema,
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ReviewModel } from './model'

export const review = new Elysia()
  .model({
    DayReview: DayReviewSchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Last24HoursReview: Last24HoursReviewSchema,
    ReviewActivityMotionResponse: ReviewActivityMotionResponseSchema,
    ReviewSegmentResponse: ReviewSegmentResponseSchema,
    ReviewSummaryResponse: ReviewSummaryResponseSchema,
    SeverityEnum: SeverityEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/review', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewModel.review_review_getQuery,
    response: { 200: ReviewModel.review_review_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Review',
      description: '**Access:** Any authenticated user.',
      operationId: 'review_review_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/review/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewModel.review_summary_review_summary_getQuery,
    response: { 200: 'ReviewSummaryResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Review Summary',
      description: '**Access:** Any authenticated user.',
      operationId: 'review_summary_review_summary_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/review/activity/motion', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewModel.motion_activity_review_activity_motion_getQuery,
    response: {
      200: ReviewModel.motion_activity_review_activity_motion_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Review'],
      summary: 'Motion Activity',
      description: '**Access:** Any authenticated user.\n\nGet motion and audio activity.',
      operationId: 'motion_activity_review_activity_motion_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/review/event/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.get_review_from_event_review_event__event_id__getParams,
    response: { 200: 'ReviewSegmentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Get Review From Event',
      description: '**Access:** Any authenticated user.',
      operationId: 'get_review_from_event_review_event__event_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/review/:review_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.get_review_review__review_id__getParams,
    response: { 200: 'ReviewSegmentResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Get Review',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'get_review_review__review_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .put('/review/:review_id/regenerate_description', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ReviewModel.regenerate_review_description_review__review_id__regenerate_description_putParams,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Generate a review item description',
      description:
        "**Access:** Admin role required.\n\nRe-runs a review item through the GenAI descriptions process.\n    Frames are always taken from recordings, and both alerts and detections are\n    accepted regardless of the camera's GenAI alerts/detections toggles.",
      operationId: 'regenerate_review_description_review__review_id__regenerate_description_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/review/:review_id/viewed', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.set_not_reviewed_review__review_id__viewed_deleteParams,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Set Not Reviewed',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'set_not_reviewed_review__review_id__viewed_delete',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/review/summarize/start/:start_ts/end/:end_ts', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ReviewModel.generate_review_summary_review_summarize_start__start_ts__end__end_ts__postParams,
    response: {
      200: ReviewModel.generate_review_summary_review_summarize_start__start_ts__end__end_ts__postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Review'],
      summary: 'Generate Review Summary',
      description:
        '**Access:** Authenticated user with access to all cameras.\n\nUse GenAI to summarize review items over a period of time.',
      operationId: 'generate_review_summary_review_summarize_start__start_ts__end__end_ts__post',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/review/:review_id/clip.mp4', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.review_clip_review__review_id__clip_mp4_getParams,
    query: ReviewModel.review_clip_review__review_id__clip_mp4_getQuery,
    response: {
      200: ReviewModel.review_clip_review__review_id__clip_mp4_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Review Clip',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'review_clip_review__review_id__clip_mp4_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/review/:review_id/preview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.review_preview_review__event_id__preview_getParams,
    query: ReviewModel.review_preview_review__event_id__preview_getQuery,
    response: {
      200: ReviewModel.review_preview_review__event_id__preview_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Review Preview',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'review_preview_review__event_id__preview_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
