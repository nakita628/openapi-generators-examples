import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenUpdateRequestBodySchema,
} from '../components'

export const accessTokenHandler = new Hono()
  .get('/access_token', (c) => { throw new Error('Not implemented') })
  .post(
    '/access_token',
    sValidator('json', Schema.toStandardSchemaV1(AccessTokenCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/access_token/:token_prefix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccessTokenUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_token/:token_prefix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
