import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          item: Schema.String.annotate({
            description: 'Domain to delete',
            jsonSchemaExamples: ['example.com'],
          }),
          type: Schema.Literals(['allow', 'deny']).annotate({
            description: 'Type of domain to delete',
            jsonSchemaExamples: ['allow'],
          }),
          kind: Schema.Literals(['exact', 'regex']).annotate({
            description: 'Kind of domain to delete',
            jsonSchemaExamples: ['exact'],
          }),
        }),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
