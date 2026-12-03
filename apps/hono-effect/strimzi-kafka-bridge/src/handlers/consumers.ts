import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConsumerSchema,
  OffsetCommitSeekListSchema,
  PartitionsSchema,
  TopicsSchema,
} from '../components'

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConsumerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PartitionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PartitionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TopicsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OffsetCommitSeekListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PartitionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          max_bytes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OffsetCommitSeekListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
