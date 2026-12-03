import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateTemporaryPathCredentialSchema } from '../components'

export const temporaryPathCredentialsHandler = new Hono().post(
  '/temporary-path-credentials',
  tbValidator('json', GenerateTemporaryPathCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
