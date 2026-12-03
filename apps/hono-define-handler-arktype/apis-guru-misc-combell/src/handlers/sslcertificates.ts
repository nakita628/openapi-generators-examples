import { Hono } from 'hono'
import {
  getSslcertificatesHandler,
  getSslcertificatesSha1FingerprintHandler,
  getSslcertificatesSha1FingerprintDownloadHandler,
} from '../routes'

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    getSslcertificatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sslcertificates/:sha1Fingerprint',
    getSslcertificatesSha1FingerprintHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sslcertificates/:sha1Fingerprint/download',
    getSslcertificatesSha1FingerprintDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
