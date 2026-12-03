import { Hono } from 'hono'
import {
  getActionDeleteServerCertificateHandler,
  postActionDeleteServerCertificateHandler,
} from '../routes'

export const actionDeleteServerCertificateHandler = new Hono()
  .get(
    '/#Action=DeleteServerCertificate',
    getActionDeleteServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteServerCertificate',
    postActionDeleteServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
