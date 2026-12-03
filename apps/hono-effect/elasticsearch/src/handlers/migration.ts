import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TypesIndexNameSchema, IndicesMigrateReindexMigrateReindexSchema } from '../components'

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([
            TypesIndexNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIndexNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/reindex/:index/_status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([
            TypesIndexNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIndexNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_migration/reindex',
    sValidator('json', Schema.toStandardSchemaV1(IndicesMigrateReindexMigrateReindexSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_migration/deprecations', (c) => { throw new Error('Not implemented') })
  .get('/_migration/system_features', (c) => { throw new Error('Not implemented') })
  .post('/_migration/system_features', (c) => { throw new Error('Not implemented') })
