import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', sValidator('json', CreateDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/domains/:domain_id', sValidator('param', z.object({ domain_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/domains/:domain_id',
    sValidator('param', z.object({ domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    sValidator('param', z.object({ domain_id: z.string() })),
    sValidator('json', UpdateDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/verify',
    sValidator('param', z.object({ domain_id: z.string() })),
    sValidator('json', VerifyDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/forge',
    sValidator('param', z.object({ domain_id: z.string() })),
    sValidator('json', EnableForgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains/claim', sValidator('json', CreateDomainClaimRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain_id/claim',
    sValidator('param', z.object({ domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/claim/verify',
    sValidator('param', z.object({ domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
