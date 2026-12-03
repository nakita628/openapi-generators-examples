import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service.name': Schema.String,
          'service.environment': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/v1/agents',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CAPTURE_BODY: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['off'] })),
          service: Schema.Struct({
            environment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['all'] }),
            ),
            name: Schema.String.annotate({ jsonSchemaExamples: ['test-service'] }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/config/v1/rum/agents', (c) => { throw new Error('Not implemented') })
