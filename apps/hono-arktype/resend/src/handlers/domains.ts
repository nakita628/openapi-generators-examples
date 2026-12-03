import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateDomainRequestSchema,
  UpdateDomainOptionsSchema,
  EnableForgeRequestSchema,
  VerifyDomainOptionsSchema,
  CreateDomainClaimRequestSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', sValidator('json', CreateDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain_id', sValidator('param', type({ domain_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/domains/:domain_id', sValidator('param', type({ domain_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('json', UpdateDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/verify',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('json', VerifyDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/forge',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('json', EnableForgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains/claim', sValidator('json', CreateDomainClaimRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain_id/claim', sValidator('param', type({ domain_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/domains/:domain_id/claim/verify',
    sValidator('param', type({ domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
