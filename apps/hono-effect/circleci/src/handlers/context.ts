import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ContextCreatedSchema } from '../components'

export const contextHandler = new Hono()
  .get(
    '/context',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'owner-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'owner-slug': Schema.optionalKey(Schema.String),
          'owner-type': Schema.optionalKey(Schema.Literals(['account', 'organization'])),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/context', sValidator('json', Schema.toStandardSchemaV1(ContextCreatedSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/context/:context_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/environment-variable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/context/:context_id/environment-variable/:env_var_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          env_var_name: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            value: Schema.String.annotate({
              description: 'The value of the environment variable',
              jsonSchemaExamples: ['some-secret-value'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/environment-variable/:env_var_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          env_var_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/restrictions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/context/:context_id/restrictions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            restriction_type: Schema.optionalKey(
              Schema.Literals(['project', 'expression', 'group']).annotate({
                description: 'Type of the restriction.',
              }),
            ),
            restriction_value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['restriction_type', 'restriction_value'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/restrictions/:restriction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          restriction_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
