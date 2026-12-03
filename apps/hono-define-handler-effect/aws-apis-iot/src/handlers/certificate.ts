import { Hono } from 'hono'
import { postCertificateRegisterHandler, postCertificateRegisterNoCaHandler } from '../routes'

export const certificateHandler = new Hono()
  .post(
    '/certificate/register',
    postCertificateRegisterHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/certificate/register-no-ca',
    postCertificateRegisterNoCaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
