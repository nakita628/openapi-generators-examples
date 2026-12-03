import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { DashboardRestApiPostSchema, DashboardRestApiPutSchema } from '../components'

export const dashboardHandler = new Hono()
  .get('/dashboard/', (c) => { throw new Error('Not implemented') })
  .post(
    '/dashboard/',
    sValidator('json', Schema.toStandardSchemaV1(DashboardRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dashboard/', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/_info', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/export/', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/dashboard/import/',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP or JSON)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'overwrite existing databases?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON map of passwords for each file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/related/:column_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/charts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/datasets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboard/:pk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboard/:pk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:pk/thumbnail/:digest/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          digest: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
