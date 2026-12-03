import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  BatchCheckPermissionBodySchema,
  PostCheckPermissionBodySchema,
  PostCheckPermissionOrErrorBodySchema,
} from '../components'

export const relationTuplesHandler = new Hono()
  .get(
    '/relation-tuples',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/batch/check',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-depth': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchCheckPermissionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
          'max-depth': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-depth': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostCheckPermissionOrErrorBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check/openapi',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
          'max-depth': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check/openapi',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-depth': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostCheckPermissionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/expand',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          object: Schema.String,
          relation: Schema.String,
          'max-depth': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
