import { Hono } from 'hono'
import {
  getActionGetServerCertificateHandler,
  postActionGetServerCertificateHandler,
} from '../routes'

export const actionGetServerCertificateHandler = new Hono()
  .get(
    '/#Action=GetServerCertificate',
    getActionGetServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetServerCertificate',
    postActionGetServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
