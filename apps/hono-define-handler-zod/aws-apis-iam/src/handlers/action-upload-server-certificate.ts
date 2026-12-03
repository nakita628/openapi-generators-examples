import { Hono } from 'hono'
import {
  getActionUploadServerCertificateHandler,
  postActionUploadServerCertificateHandler,
} from '../routes'

export const actionUploadServerCertificateHandler = new Hono()
  .get(
    '/#Action=UploadServerCertificate',
    getActionUploadServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UploadServerCertificate',
    postActionUploadServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
