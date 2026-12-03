import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthenticationResultRequestSchema } from '../components'

export const getAuthenticationResultHandler = new Hono().post(
  '/getAuthenticationResult',
  tbValidator('json', AuthenticationResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
