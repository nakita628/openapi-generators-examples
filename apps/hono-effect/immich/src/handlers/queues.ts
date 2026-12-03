import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  QueueDeleteDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueUpdateDtoSchema,
} from '../components'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .get(
    '/queues/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(QueueUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(QueueJobStatusSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:name/jobs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(QueueDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
