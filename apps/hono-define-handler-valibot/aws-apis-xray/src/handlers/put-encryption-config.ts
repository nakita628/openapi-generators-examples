import { Hono } from 'hono'
import { postPutEncryptionConfigHandler } from '../routes'

export const putEncryptionConfigHandler = new Hono().post(
  '/PutEncryptionConfig',
  postPutEncryptionConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
