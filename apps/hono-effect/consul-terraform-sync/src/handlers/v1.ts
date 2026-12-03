import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TaskRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/status/cluster', (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ run: Schema.optionalKey(Schema.Literals(['now', 'inspect'])) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tasks/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ jsonSchemaExamples: ['taskA'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tasks/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ jsonSchemaExamples: ['taskA'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
