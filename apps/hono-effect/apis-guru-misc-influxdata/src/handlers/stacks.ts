import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          stackID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:stack_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:stack_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalResources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                kind: Schema.String,
                resourceID: Schema.String,
                templateMetaName: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          templateURLs: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
