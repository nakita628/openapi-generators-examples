import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invitationKey: Schema.optionalKey(Schema.String),
          addonBetaInvitationKey: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          pass: Schema.optionalKey(Schema.String),
          url_next: Schema.optionalKey(Schema.String),
          terms: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WannabeUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/applications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
