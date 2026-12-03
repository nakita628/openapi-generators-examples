import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GenerateTemporaryVolumeCredentialSchema } from '../components'

export const temporaryVolumeCredentialsHandler = new Hono().post(
  '/temporary-volume-credentials',
  sValidator('json', GenerateTemporaryVolumeCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
