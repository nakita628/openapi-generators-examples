import { Hono } from 'hono'
import {
  getActionUploadSigningCertificateHandler,
  postActionUploadSigningCertificateHandler,
} from '../routes'

export const actionUploadSigningCertificateHandler = new Hono()
  .get(
    '/#Action=UploadSigningCertificate',
    getActionUploadSigningCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UploadSigningCertificate',
    postActionUploadSigningCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
