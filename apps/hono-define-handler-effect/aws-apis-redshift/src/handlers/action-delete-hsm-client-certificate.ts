import { Hono } from 'hono'
import {
  getActionDeleteHsmClientCertificateHandler,
  postActionDeleteHsmClientCertificateHandler,
} from '../routes'

export const actionDeleteHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=DeleteHsmClientCertificate',
    getActionDeleteHsmClientCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteHsmClientCertificate',
    postActionDeleteHsmClientCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
