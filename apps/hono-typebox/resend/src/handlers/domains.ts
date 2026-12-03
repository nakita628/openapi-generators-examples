import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains', tbValidator('json', CreateDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain_id',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    tbValidator('json', UpdateDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/verify',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    tbValidator('json', VerifyDomainOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/forge',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    tbValidator('json', EnableForgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/domains/claim', tbValidator('json', CreateDomainClaimRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domain_id/claim',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/claim/verify',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
