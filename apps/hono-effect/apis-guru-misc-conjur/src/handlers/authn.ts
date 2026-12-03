import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { AccountNameSchema, RoleTypeSchema } from '../components'

export const authnHandler = new Hono()
  .put(
    '/authn/:account/api_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ role: Schema.optionalKey(RoleTypeSchema) })),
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
  .get(
    '/authn/:account/login',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema }))),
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
  .put(
    '/authn/:account/password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema }))),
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
    '/authn/:account/:login/authenticate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          login: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['admin'] }),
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
          'accept-encoding': Schema.Literals(['application/json', 'base64']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
