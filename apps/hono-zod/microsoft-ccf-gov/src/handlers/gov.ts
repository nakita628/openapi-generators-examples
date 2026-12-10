import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IdentityTypeSchema, JavascriptAppCaseSchema, TransactionIdSchema } from '../components'

export const govHandler = new Hono()
  .get(
    '/gov/api',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/commit',
    sValidator(
      'query',
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        view_history: z.stringbool().exactOptional(),
        view_history_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId',
    sValidator('param', z.object({ proposalId: z.string().regex(/^[a-f0-9]{64}$/) })),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    sValidator('param', z.object({ proposalId: z.string().regex(/^[a-f0-9]{64}$/) })),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    sValidator(
      'param',
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    sValidator(
      'param',
      z.object({
        proposalId: z.string().regex(/^[a-f0-9]{64}$/),
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    sValidator('param', z.object({ proposalId: z.string().regex(/^[a-f0-9]{64}$/) })),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    sValidator(
      'param',
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    sValidator(
      'param',
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    sValidator(
      'param',
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    sValidator(
      'query',
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt/cose',
    sValidator(
      'query',
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        transaction_id: TransactionIdSchema,
        identity_type: IdentityTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    sValidator(
      'param',
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    sValidator(
      'param',
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/info',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-app',
    sValidator(
      'query',
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        case: JavascriptAppCaseSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    sValidator('param', z.object({ moduleName: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/jwk',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members/:memberId',
    sValidator(
      'param',
      z.object({
        memberId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes/:nodeId',
    sValidator(
      'param',
      z.object({
        nodeId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    sValidator('param', z.object({ transactionId: z.string().regex(/^[0-9]+\.[0-9]+$/) })),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users',
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users/:userId',
    sValidator(
      'param',
      z.object({
        userId: z
          .string()
          .regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .max(3552),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('latest').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    sValidator(
      'query',
      z.object({
        'api-version': z.string().default('latest').exactOptional(),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
