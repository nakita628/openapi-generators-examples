import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const articleHandler = new Hono()
  .get(
    '/article/:article_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/fans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/markdown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/related',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/responses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
