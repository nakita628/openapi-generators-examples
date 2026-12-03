import { Hono } from 'hono'
import { postRemotestoreRestoreHandler } from '../routes'

export const remotestoreHandler = new Hono().post(
  '/_remotestore/_restore',
  postRemotestoreRestoreHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
