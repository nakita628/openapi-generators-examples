import { Hono } from 'hono'
import { postBackupHandler } from '../routes'

export const backupHandler = new Hono().post(
  '/backup',
  postBackupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
