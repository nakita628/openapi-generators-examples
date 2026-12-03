import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .post('/queues', (c) => { throw new Error('Not implemented') })
  .delete(
    '/queues/:queueName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirm: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:queueName/config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ queueName: Schema.String, queueMessageId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regions: Schema.optionalKey(Schema.String),
          delay: Schema.optionalKey(Schema.String),
          expiration: Schema.optionalKey(Schema.String),
          contentType: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ queueName: Schema.String, queueMessageId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
