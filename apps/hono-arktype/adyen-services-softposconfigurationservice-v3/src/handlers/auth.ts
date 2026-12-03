import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CertificateLoadingRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/certificate',
  sValidator('header', type({ 'x-api-key?': 'string' })),
  sValidator('json', CertificateLoadingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
