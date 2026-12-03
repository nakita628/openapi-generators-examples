import { Hono } from 'hono'
import {
  getActionUpdateSigningCertificateHandler,
  postActionUpdateSigningCertificateHandler,
} from '../routes'

export const actionUpdateSigningCertificateHandler = new Hono()
  .get(
    '/#Action=UpdateSigningCertificate',
    getActionUpdateSigningCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateSigningCertificate',
    postActionUpdateSigningCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
