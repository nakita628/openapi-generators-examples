import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateVerificationRequestSchema, VerificationRequestSchema } from '../components'

export const verificationHandler = new Hono()
  .get(
    '/verification',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        providerAccountId: z.string().exactOptional(),
        verificationType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/verification', sValidator('json', UpdateVerificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/verification', sValidator('json', VerificationRequestSchema), (c) => { throw new Error('Not implemented') })
