import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EeCreatePinRequestSchema,
  EeOffersRequestSchema,
  EeValidatePinRequestSchema,
  ItvAssignMsisdnRequestSchema,
} from '../components'

export const eeHandler = new Hono()
  .post(
    '/ee/msisdn',
    sValidator('query', z.object({ lang: z.string().exactOptional() })),
    sValidator('json', ItvAssignMsisdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/offers',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EeOffersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ee/pin',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EeCreatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/pin',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EeValidatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/plans', sValidator('query', z.object({ lang: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ee/plans/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/token/create', (c) => { throw new Error('Not implemented') })
