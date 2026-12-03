import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateVerificationRequestSchema, VerificationRequestSchema } from '../components'

export const verificationHandler = new Hono()
  .get(
    '/verification',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'providerAccountId?': 'string',
        'verificationType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/verification', sValidator('json', UpdateVerificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/verification', sValidator('json', VerificationRequestSchema), (c) => { throw new Error('Not implemented') })
