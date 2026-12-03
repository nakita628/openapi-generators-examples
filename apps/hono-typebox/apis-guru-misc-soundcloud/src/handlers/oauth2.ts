import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AuthorizationCodeSchema, PasswordSchema, RefreshTokenSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  tbValidator('form', Type.Union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema])),
  (c) => { throw new Error('Not implemented') },
)
