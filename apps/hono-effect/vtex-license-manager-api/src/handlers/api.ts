import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  UpdateappkeyRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/license-manager/site/pvt/logins/list/paged',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          sortType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
          sortType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/license-manager/users',
    sValidator('json', Schema.toStandardSchemaV1(CreateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'Array containing IDs of the roles',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, roleId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/vlm/account', (c) => { throw new Error('Not implemented') })
  .get('/api/vlm/account/stores', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/vlm/appkeys',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/vlm/appkeys',
    sValidator('json', Schema.toStandardSchemaV1(CreatenewappkeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/vlm/appkeys/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateappkeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
