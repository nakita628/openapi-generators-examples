import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthenticationResultRequestSchema } from '../components'

export const getAuthenticationResultHandler = new Hono().post(
  '/getAuthenticationResult',
  sValidator('json', AuthenticationResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
