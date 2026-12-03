import { Hono } from 'hono'
import { postGetTemporaryGluePartitionCredentialsHandler } from '../routes'

export const getTemporaryGluePartitionCredentialsHandler = new Hono().post(
  '/GetTemporaryGluePartitionCredentials',
  postGetTemporaryGluePartitionCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
