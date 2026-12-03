import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({ item: Schema.String.annotate({ description: 'group name' }) }),
      ).annotate({ jsonSchemaExamples: [[{ item: 'test1' }, { item: 'test2' }]] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
