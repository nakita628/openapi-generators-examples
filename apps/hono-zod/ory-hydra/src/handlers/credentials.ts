import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateVerifiableCredentialRequestBodySchema } from '../components'

export const credentialsHandler = new Hono().post(
  '/credentials',
  sValidator('json', CreateVerifiableCredentialRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
