import { Hono } from 'hono'
import { postPdfCertificateHandler } from '../routes'

export const pdfHandler = new Hono().post(
  '/pdf/certificate',
  postPdfCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
