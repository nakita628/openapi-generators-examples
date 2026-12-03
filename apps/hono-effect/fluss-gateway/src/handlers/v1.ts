import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AlterTableBodySchema,
  CreateDatabaseBodySchema,
  CreatePartitionBodySchema,
  CreateTableBodySchema,
  WriteBodyValueSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/clusters', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/clusters/:cluster/databases',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateDatabaseBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String, database: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String, database: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String, database: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTableBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlterTableBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreatePartitionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          table: Schema.String,
          partition: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WriteBodyValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/openapi.json', (c) => { throw new Error('Not implemented') })
