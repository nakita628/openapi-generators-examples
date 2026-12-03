import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', sValidator('json', CreateDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain_id', sValidator('param', v.object({ domain_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator('json', UpdateDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/verify',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator('json', VerifyDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/forge',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator('json', EnableForgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains/claim', sValidator('json', CreateDomainClaimRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain_id/claim',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/claim/verify',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
