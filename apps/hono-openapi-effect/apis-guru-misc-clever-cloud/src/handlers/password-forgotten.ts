import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const passwordForgottenHandler = new Hono()
  .get(
    '/password_forgotten',
    describeRoute({
      operationId: 'getPasswordForgotten',
      responses: { '200': { description: 'getPasswordForgottenForm' } },
      tags: ['all', 'password_forgotten'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten',
    describeRoute({
      operationId: 'postPasswordForgotten',
      responses: { '200': { description: 'askForPasswordResetViaForm' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          login: Schema.optionalKey(Schema.String),
          drop_tokens: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ testerpass: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'getPasswordForgottenKey',
      responses: { '200': { description: 'confirmPasswordResetRequest' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    describeRoute({
      operationId: 'postPasswordForgottenKey',
      responses: { '200': { description: 'resetPasswordForgotten' } },
      tags: ['all', 'password_forgotten'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pass: Schema.optionalKey(Schema.String),
          pass2: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
