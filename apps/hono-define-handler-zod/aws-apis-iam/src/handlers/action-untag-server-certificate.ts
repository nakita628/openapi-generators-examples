import { Hono } from 'hono'
import {
  getActionUntagServerCertificateHandler,
  postActionUntagServerCertificateHandler,
} from '../routes'

export const actionUntagServerCertificateHandler = new Hono()
  .get(
    '/#Action=UntagServerCertificate',
    getActionUntagServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagServerCertificate',
    postActionUntagServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
