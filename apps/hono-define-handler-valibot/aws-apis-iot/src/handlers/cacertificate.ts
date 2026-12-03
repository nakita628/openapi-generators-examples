import { Hono } from 'hono'
import {
  getCacertificateCaCertificateIdHandler,
  putCacertificateCaCertificateIdHandler,
  deleteCacertificateCaCertificateIdHandler,
  postCacertificateHandler,
} from '../routes'

export const cacertificateHandler = new Hono()
  .get(
    '/cacertificate/:caCertificateId',
    getCacertificateCaCertificateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cacertificate/:caCertificateId',
    putCacertificateCaCertificateIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cacertificate/:caCertificateId',
    deleteCacertificateCaCertificateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cacertificate',
    postCacertificateHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
