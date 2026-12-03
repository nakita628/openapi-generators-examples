import { Hono } from 'hono'
import { postEpfscCertificateHandler } from '../routes'

export const epfscHandler = new Hono().post(
  '/epfsc/certificate',
  postEpfscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
