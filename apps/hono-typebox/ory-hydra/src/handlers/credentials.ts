import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateVerifiableCredentialRequestBodySchema } from '../components'

export const credentialsHandler = new Hono().post(
  '/credentials',
  tbValidator('json', CreateVerifiableCredentialRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
