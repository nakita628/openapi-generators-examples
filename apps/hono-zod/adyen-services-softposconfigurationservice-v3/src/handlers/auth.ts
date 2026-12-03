import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CertificateLoadingRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/certificate',
  sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
  sValidator('json', CertificateLoadingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
