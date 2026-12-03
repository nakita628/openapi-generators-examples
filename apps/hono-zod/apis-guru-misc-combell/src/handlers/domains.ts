import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    sValidator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains/registrations', sValidator('json', RegisterDomainSchema), (c) => { throw new Error('Not implemented') })
  .post('/domains/transfers', sValidator('json', TransferDomainSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/nameservers',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
    ),
    sValidator('json', EditNameServersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/renew',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
    ),
    sValidator('json', EditDomainWillRenewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
