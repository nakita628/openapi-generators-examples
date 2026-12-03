import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateVerificationRequestSchema, VerificationRequestSchema } from '../components'

export const verificationHandler = new Hono()
  .get(
    '/verification',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.string(),
          providerAccountId: v.string(),
          verificationType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/verification', sValidator('json', UpdateVerificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/verification', sValidator('json', VerificationRequestSchema), (c) => { throw new Error('Not implemented') })
