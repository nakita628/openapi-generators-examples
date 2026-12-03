import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'assignee.email': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{assigneeEmail}}'] }),
          ),
          'target.id': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{targetId}}'] }),
          ),
          context: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{context}}'] }),
          ),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{page}}'] })),
          perPage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{desired number per page}}'] }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['open'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NewTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
