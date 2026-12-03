import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuthorizationCodeSchema, PasswordSchema, RefreshTokenSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  sValidator('form', z.union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema])),
  (c) => { throw new Error('Not implemented') },
)
