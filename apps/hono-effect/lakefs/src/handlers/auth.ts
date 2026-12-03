import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UserCreationSchema,
  LoginInformationSchema,
  ExternalLoginInformationSchema,
  GroupCreationSchema,
  PolicySchema,
  ExternalPrincipalCreationSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    sValidator('json', Schema.toStandardSchemaV1(LoginInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/external/principal/login',
    sValidator('json', Schema.toStandardSchemaV1(ExternalLoginInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/users', sValidator('json', Schema.toStandardSchemaV1(UserCreationSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/groups',
    sValidator('json', Schema.toStandardSchemaV1(GroupCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/policies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/policies', sValidator('json', Schema.toStandardSchemaV1(PolicySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/policies/:policyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/policies/:policyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/policies/:policyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/credentials',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, accessKeyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, accessKeyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/policies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          effective: Schema.String.check(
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
  .put(
    '/auth/users/:userId/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, policyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, policyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/external/principals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ExternalPrincipalCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/external/principals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/external/principals',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/policies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(-1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, policyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, policyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
