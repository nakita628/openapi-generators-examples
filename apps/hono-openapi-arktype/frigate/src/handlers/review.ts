import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
} from '../components'

export const reviewHandler = new Hono()
  .get(
    '/review',
    describeRoute({
      tags: ['Review'],
      summary: 'Review',
      operationId: 'review_review_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(type(ReviewSegmentResponseSchema).array()) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator(
      'query',
      type({
        'cameras?': 'string',
        'labels?': 'string',
        'zones?': 'string',
        'reviewed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'severity?': SeverityEnumSchema,
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/summary',
    describeRoute({
      tags: ['Review'],
      summary: 'Review Summary',
      operationId: 'review_summary_review_summary_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(ReviewSummaryResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator(
      'query',
      type({
        'cameras?': 'string',
        'labels?': 'string',
        'zones?': 'string',
        'timezone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/activity/motion',
    describeRoute({
      tags: ['Review'],
      summary: 'Motion Activity',
      description: '**Access:** Any authenticated user.\n\nGet motion and audio activity.',
      operationId: 'motion_activity_review_activity_motion_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(type(ReviewActivityMotionResponseSchema).array()),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'query',
      type({
        'cameras?': 'string',
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'scale?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/event/:event_id',
    describeRoute({
      tags: ['Review'],
      summary: 'Get Review From Event',
      operationId: 'get_review_from_event_review_event__event_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(ReviewSegmentResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator('param', type({ event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id',
    describeRoute({
      tags: ['Review'],
      summary: 'Get Review',
      operationId: 'get_review_review__review_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(ReviewSegmentResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', type({ review_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/review/:review_id/regenerate_description',
    describeRoute({
      tags: ['Review'],
      summary: 'Generate a review item description',
      description:
        "**Access:** Admin role required.\n\nRe-runs a review item through the GenAI descriptions process.\n    Frames are always taken from recordings, and both alerts and detections are\n    accepted regardless of the camera's GenAI alerts/detections toggles.",
      operationId: 'regenerate_review_description_review__review_id__regenerate_description_put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', type({ review_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:review_id/viewed',
    describeRoute({
      tags: ['Review'],
      summary: 'Set Not Reviewed',
      operationId: 'set_not_reviewed_review__review_id__viewed_delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', type({ review_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/review/summarize/start/:start_ts/end/:end_ts',
    describeRoute({
      tags: ['Review'],
      summary: 'Generate Review Summary',
      description:
        '**Access:** Authenticated user with access to all cameras.\n\nUse GenAI to summarize review items over a period of time.',
      operationId: 'generate_review_summary_review_summarize_start__start_ts__end__end_ts__post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      type({
        start_ts: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        end_ts: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id/clip.mp4',
    describeRoute({
      tags: ['Media'],
      summary: 'Review Clip',
      operationId: 'review_clip_review__review_id__clip_mp4_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', type({ review_id: 'string' })),
    validator(
      'query',
      type({
        'padding?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Padding to apply to clip.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:event_id/preview',
    describeRoute({
      tags: ['Media'],
      summary: 'Review Preview',
      operationId: 'review_preview_review__event_id__preview_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', type({ event_id: 'string' })),
    validator('query', type({ 'format?': "'gif' | 'mp4'" })),
    (c) => { throw new Error('Not implemented') },
  )
