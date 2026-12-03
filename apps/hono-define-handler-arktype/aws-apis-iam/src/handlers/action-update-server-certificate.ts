import { Hono } from 'hono'
import {
  getActionUpdateServerCertificateHandler,
  postActionUpdateServerCertificateHandler,
} from '../routes'

export const actionUpdateServerCertificateHandler = new Hono()
  .get(
    '/#Action=UpdateServerCertificate',
    getActionUpdateServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateServerCertificate',
    postActionUpdateServerCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
