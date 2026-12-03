import { Hono } from 'hono'
import { getDbaasCaCertificateHandler } from '../routes'

export const dbaasCaCertificateHandler = new Hono().get(
  '/dbaas-ca-certificate',
  getDbaasCaCertificateHandler(async (c) => { throw new Error('Not implemented') }),
)
