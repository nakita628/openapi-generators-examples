import { Hono } from 'hono'
import {
  getActionListSigningCertificatesHandler,
  postActionListSigningCertificatesHandler,
} from '../routes'

export const actionListSigningCertificatesHandler = new Hono()
  .get(
    '/#Action=ListSigningCertificates',
    getActionListSigningCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSigningCertificates',
    postActionListSigningCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
