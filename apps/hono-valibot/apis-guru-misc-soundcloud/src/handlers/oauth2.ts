import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuthorizationCodeSchema, PasswordSchema, RefreshTokenSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  sValidator('form', v.union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema])),
  (c) => { throw new Error('Not implemented') },
)
