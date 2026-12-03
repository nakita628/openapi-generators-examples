import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ReportDefinitionSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/Reports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
