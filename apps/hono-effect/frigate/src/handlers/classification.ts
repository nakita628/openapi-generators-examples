import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GenerateObjectExamplesBodySchema, GenerateStateExamplesBodySchema } from '../components'

export const classificationHandler = new Hono()
  .get(
    '/classification/:name/dataset',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/attributes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_type: Schema.optionalKey(Schema.String),
          group_by_model: Schema.String.check(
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
    '/classification/:name/train',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, old_category: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/categorize',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/create',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/state',
    sValidator('json', Schema.toStandardSchemaV1(GenerateStateExamplesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/object',
    sValidator('json', Schema.toStandardSchemaV1(GenerateObjectExamplesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classification/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
