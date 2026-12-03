import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const asyncFunctionHandler = new Hono()
  .post(
    '/async-function/:functionName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/async-function/:functionName.:namespace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
