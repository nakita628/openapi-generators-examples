import { Hono } from 'hono'
import {
  getClientcertificatesClientcertificateIdHandler,
  deleteClientcertificatesClientcertificateIdHandler,
  patchClientcertificatesClientcertificateIdHandler,
  getClientcertificatesHandler,
  postClientcertificatesHandler,
} from '../routes'

export const clientcertificatesHandler = new Hono()
  .get(
    '/clientcertificates/:clientcertificate_id',
    getClientcertificatesClientcertificateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clientcertificates/:clientcertificate_id',
    deleteClientcertificatesClientcertificateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/clientcertificates/:clientcertificate_id',
    patchClientcertificatesClientcertificateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clientcertificates',
    getClientcertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clientcertificates',
    postClientcertificatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
