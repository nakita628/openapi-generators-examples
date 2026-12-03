import { Hono } from 'hono'
import { postTemporaryVolumeCredentialsHandler } from '../routes'

export const temporaryVolumeCredentialsHandler = new Hono().post(
  '/temporary-volume-credentials',
  postTemporaryVolumeCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
