import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateMySqlDatabaseSchema,
  CreateMySqlUserSchema,
  UpdateUserPasswordRequestSchema,
  UpdateUserStatusRequestSchema,
} from '../components'

export const mysqldatabasesHandler = new Hono()
  .get(
    '/mysqldatabases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases',
    sValidator('json', Schema.toStandardSchemaV1(CreateMySqlDatabaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ database_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateMySqlUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseName: Schema.String, userName: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          user_name: Schema.String.annotate({ description: 'Name of the user.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseName: Schema.String, userName: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          user_name: Schema.String.annotate({ description: 'Name of the user.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseName: Schema.String, userName: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          user_name: Schema.String.annotate({ description: 'Name of the user.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
