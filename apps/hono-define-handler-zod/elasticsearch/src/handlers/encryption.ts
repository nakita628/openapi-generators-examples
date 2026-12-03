import { Hono } from 'hono'
import { postEncryptionResetHandler } from '../routes'

export const encryptionHandler = new Hono().post(
  '/_encryption/_reset',
  postEncryptionResetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
