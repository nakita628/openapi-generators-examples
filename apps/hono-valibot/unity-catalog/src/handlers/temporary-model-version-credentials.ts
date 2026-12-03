import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GenerateTemporaryModelVersionCredentialSchema } from '../components'

export const temporaryModelVersionCredentialsHandler = new Hono().post(
  '/temporary-model-version-credentials',
  sValidator('json', GenerateTemporaryModelVersionCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
