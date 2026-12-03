import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CertificateLoadingRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/certificate',
  sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
  sValidator('json', CertificateLoadingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
