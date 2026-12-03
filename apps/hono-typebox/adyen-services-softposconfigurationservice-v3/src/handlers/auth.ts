import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CertificateLoadingRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/certificate',
  tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
  tbValidator('json', CertificateLoadingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
