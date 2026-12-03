import { Hono } from 'hono'
import {
  postCertificatesExternalHandler,
  getCertificatesExternalCaHandler,
  getCertificatesWebhooksCaHandler,
  postCertificatesWebhooksCaHandler,
  deleteCertificatesWebhooksCaHandler,
} from '../routes'

export const certificatesHandler = new Hono()
  .post(
    '/certificates/external',
    postCertificatesExternalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/certificates/external/ca',
    getCertificatesExternalCaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/certificates/webhooks/ca',
    getCertificatesWebhooksCaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/certificates/webhooks/ca',
    postCertificatesWebhooksCaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/certificates/webhooks/ca',
    deleteCertificatesWebhooksCaHandler(async (c) => { throw new Error('Not implemented') }),
  )
