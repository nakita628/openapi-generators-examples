import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key/inbox/:inbox_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/api-key/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/api-key/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/ephemeral',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/get_JWT',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokenModelBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    sValidator('json', Schema.toStandardSchemaV1(ResetPasswordModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokenModelBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
