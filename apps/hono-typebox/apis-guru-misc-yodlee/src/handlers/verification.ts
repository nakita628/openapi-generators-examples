import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateVerificationRequestSchema, VerificationRequestSchema } from '../components'

export const verificationHandler = new Hono()
  .get(
    '/verification',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        providerAccountId: Type.Optional(Type.String()),
        verificationType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/verification', tbValidator('json', UpdateVerificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/verification', tbValidator('json', VerificationRequestSchema), (c) => { throw new Error('Not implemented') })
