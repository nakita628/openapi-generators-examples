import { Hono } from 'hono'
import {
  getCertificatesHandler,
  postCertificatesHandler,
  getCertificatesCertificateIdHandler,
  deleteCertificatesCertificateIdHandler,
  putCertificatesCertificateIdNewStatusHandler,
} from '../routes'

export const certificatesHandler = new Hono()
  .get(
    '/certificates',
    getCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/certificates',
    postCertificatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/certificates/:certificateId',
    getCertificatesCertificateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/certificates/:certificateId',
    deleteCertificatesCertificateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/certificates/:certificateId#newStatus',
    putCertificatesCertificateIdNewStatusHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
