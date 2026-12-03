import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  EeCreatePinRequestSchema,
  EeOffersRequestSchema,
  EeValidatePinRequestSchema,
  ItvAssignMsisdnRequestSchema,
} from '../components'

export const eeHandler = new Hono()
  .post(
    '/ee/msisdn',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvAssignMsisdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/offers',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', EeOffersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ee/pin',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', EeCreatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/pin',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', EeValidatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/plans', sValidator('query', v.partial(v.object({ lang: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/ee/plans/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ee/token/create', (c) => { throw new Error('Not implemented') })
