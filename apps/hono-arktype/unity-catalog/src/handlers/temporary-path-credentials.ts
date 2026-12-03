import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GenerateTemporaryPathCredentialSchema } from '../components'

export const temporaryPathCredentialsHandler = new Hono().post(
  '/temporary-path-credentials',
  sValidator('json', GenerateTemporaryPathCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
