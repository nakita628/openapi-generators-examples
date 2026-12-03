import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          transitionExecutionId: Schema.optionalKey(Schema.String),
          transitionId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          workflowExecutionId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/logs', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/:logId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/logs/:logId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
