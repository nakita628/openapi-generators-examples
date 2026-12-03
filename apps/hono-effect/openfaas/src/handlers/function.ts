import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const functionHandler = new Hono()
  .post(
    '/function/:functionName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/function/:functionName.:namespace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
