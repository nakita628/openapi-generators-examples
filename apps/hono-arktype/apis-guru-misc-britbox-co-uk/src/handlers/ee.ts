import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EeCreatePinRequestSchema,
  EeOffersRequestSchema,
  EeValidatePinRequestSchema,
  ItvAssignMsisdnRequestSchema,
} from '../components'

export const eeHandler = new Hono()
  .post(
    '/ee/msisdn',
    sValidator('query', type({ 'lang?': 'string' })),
    sValidator('json', ItvAssignMsisdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/offers',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', EeOffersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ee/pin',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', EeCreatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/pin',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', EeValidatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/plans', sValidator('query', type({ 'lang?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ee/plans/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'lang?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/token/create', (c) => { throw new Error('Not implemented') })
