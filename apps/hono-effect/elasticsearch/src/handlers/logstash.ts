import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TypesIdSchema, LogstashTypesPipelineSchema } from '../components'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_logstash/pipeline/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(LogstashTypesPipelineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_logstash/pipeline/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_logstash/pipeline', (c) => { throw new Error('Not implemented') })
