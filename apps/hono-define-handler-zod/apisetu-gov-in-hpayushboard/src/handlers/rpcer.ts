import { Hono } from 'hono'
import { postRpcerCertificateHandler } from '../routes'

export const rpcerHandler = new Hono().post(
  '/rpcer/certificate',
  postRpcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
