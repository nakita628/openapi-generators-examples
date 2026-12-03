import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ObtainTokenRequestSchema,
  RenewTokenRequestSchema,
  RevokeTokenRequestSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/clients/:client_id/access-token/renew',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RenewTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/revoke',
    sValidator('json', Schema.toStandardSchemaV1(RevokeTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    sValidator('json', Schema.toStandardSchemaV1(ObtainTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
