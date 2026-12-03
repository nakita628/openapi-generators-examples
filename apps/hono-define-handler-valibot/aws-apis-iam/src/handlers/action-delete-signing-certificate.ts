import { Hono } from 'hono'
import {
  getActionDeleteSigningCertificateHandler,
  postActionDeleteSigningCertificateHandler,
} from '../routes'

export const actionDeleteSigningCertificateHandler = new Hono()
  .get(
    '/#Action=DeleteSigningCertificate',
    getActionDeleteSigningCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSigningCertificate',
    postActionDeleteSigningCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
