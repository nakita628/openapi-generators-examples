import { Hono } from 'hono'
import {
  getActionTagServerCertificateHandler,
  postActionTagServerCertificateHandler,
} from '../routes'

export const actionTagServerCertificateHandler = new Hono()
  .get(
    '/#Action=TagServerCertificate',
    getActionTagServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagServerCertificate',
    postActionTagServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
