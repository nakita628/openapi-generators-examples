import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BlueprintInstanceRequestSchema,
  BlueprintUploadRequestSchema,
  PatchedBlueprintInstanceRequestSchema,
} from '../components'

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          path: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/',
    sValidator('json', Schema.toStandardSchemaV1(BlueprintInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BlueprintInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedBlueprintInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instance_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/managed/blueprints/available/', (c) => { throw new Error('Not implemented') })
  .post(
    '/managed/blueprints/import/',
    sValidator('form', Schema.toStandardSchemaV1(BlueprintUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/validate/',
    sValidator('form', Schema.toStandardSchemaV1(BlueprintUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
