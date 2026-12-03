import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AccountNameSchema, KindSchema, ResourceIDSchema, RoleTypeSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles/:account/:kind/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.String),
          memberships: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description: 'Skips this many items before returning the rest',
                jsonSchemaExamples: [20],
              }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description: 'Return no more than this number of results',
                jsonSchemaExamples: [10],
              }),
          ),
          count: Schema.optionalKey(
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
              .annotate({
                description: 'Return only the count of results',
                jsonSchemaExamples: [true],
              }),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['user'] }),
          ),
          graph: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/:account/:kind/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ members: Schema.String, member: RoleTypeSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:account/:kind/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ members: Schema.String, member: RoleTypeSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
