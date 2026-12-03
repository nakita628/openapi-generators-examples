import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthorizationCodeSchema, PasswordSchema, RefreshTokenSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
