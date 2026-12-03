import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthenticationResultRequestSchema } from '../components'

export const getAuthenticationResultHandler = new Hono().post(
  '/getAuthenticationResult',
  sValidator('json', Schema.toStandardSchemaV1(AuthenticationResultRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
