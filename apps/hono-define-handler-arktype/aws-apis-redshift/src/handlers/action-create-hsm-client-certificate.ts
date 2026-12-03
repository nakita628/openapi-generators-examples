import { Hono } from 'hono'
import {
  getActionCreateHsmClientCertificateHandler,
  postActionCreateHsmClientCertificateHandler,
} from '../routes'

export const actionCreateHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=CreateHsmClientCertificate',
    getActionCreateHsmClientCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateHsmClientCertificate',
    postActionCreateHsmClientCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
