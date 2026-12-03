import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateTemporaryVolumeCredentialSchema } from '../components'

export const temporaryVolumeCredentialsHandler = new Hono().post(
  '/temporary-volume-credentials',
  tbValidator('json', GenerateTemporaryVolumeCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
