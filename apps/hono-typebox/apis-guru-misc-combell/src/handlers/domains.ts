import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    tbValidator(
      'query',
      Type.Object({
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains/registrations', tbValidator('json', RegisterDomainSchema), (c) => { throw new Error('Not implemented') })
  .post('/domains/transfers', tbValidator('json', TransferDomainSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domainName',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'The domain name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/nameservers',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'The domain name' }) }),
    ),
    tbValidator('json', EditNameServersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/renew',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'The domain name' }) }),
    ),
    tbValidator('json', EditDomainWillRenewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
