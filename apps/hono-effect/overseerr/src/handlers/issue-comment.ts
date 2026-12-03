import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issueComment/:commentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issueComment/:commentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
