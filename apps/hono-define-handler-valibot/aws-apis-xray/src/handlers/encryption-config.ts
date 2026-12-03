import { Hono } from 'hono'
import { postEncryptionConfigHandler } from '../routes'

export const encryptionConfigHandler = new Hono().post(
  '/EncryptionConfig',
  postEncryptionConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
