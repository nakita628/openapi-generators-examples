import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchSecretIdSchema, PostSecretsSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostSecretsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/secrets', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/secrets/:secretId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ secretId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/secrets/:secretId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ secretId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/:secretId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ secretId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSecretIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
