import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          healthcheck: Schema.String,
          pod: Schema.String,
          format: Schema.Literal('text'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String, pod: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, healthcheck: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
