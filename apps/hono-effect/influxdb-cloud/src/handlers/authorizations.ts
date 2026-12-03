import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthorizationPostRequestSchema, AuthorizationUpdateRequestSchema } from '../components'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthorizationPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthorizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
