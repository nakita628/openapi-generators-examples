import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ExecuteQuerySchema, NameSearchSchema } from '../components'

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queryId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExecuteQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/search',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
