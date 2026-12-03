import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuthorizationCodeSchema, PasswordSchema, RefreshTokenSchema } from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  sValidator('form', type(type(AuthorizationCodeSchema).or(RefreshTokenSchema)).or(PasswordSchema)),
  (c) => { throw new Error('Not implemented') },
)
