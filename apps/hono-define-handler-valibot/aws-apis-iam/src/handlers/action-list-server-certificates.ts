import { Hono } from 'hono'
import {
  getActionListServerCertificatesHandler,
  postActionListServerCertificatesHandler,
} from '../routes'

export const actionListServerCertificatesHandler = new Hono()
  .get(
    '/#Action=ListServerCertificates',
    getActionListServerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListServerCertificates',
    postActionListServerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
