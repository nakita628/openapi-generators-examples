import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateInvitedUserSchemaSchema } from '../components'

export const inviteHandler = new Hono()
  .get(
    '/invite/:token/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invite/:token/signup',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateInvitedUserSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
