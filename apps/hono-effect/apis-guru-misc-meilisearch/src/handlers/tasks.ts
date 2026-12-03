import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
          indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
          types: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
          ),
          statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          canceledBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(Schema.String),
          indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
          types: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
          ),
          statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          canceledBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/0', (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/cancel',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(Schema.String),
          indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
          types: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
          ),
          statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          canceledBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
