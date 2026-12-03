import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ReviewSegmentResponseSchema)),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          zones: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          reviewed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          severity: Schema.optionalKey(SeverityEnumSchema),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReviewSummaryResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          zones: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ReviewActivityMotionResponseSchema)),
              ),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cameras: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          scale: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReviewSegmentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReviewSegmentResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_ts: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          end_ts: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padding: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ description: 'Padding to apply to clip.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['gif', 'mp4']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('gif')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
