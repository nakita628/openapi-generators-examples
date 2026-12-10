import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IdentityTypeSchema, JavascriptAppCaseSchema, TransactionIdSchema } from '../components'

export const govHandler = new Hono()
  .get(
    '/gov/api',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/commit',
    sValidator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        view_history: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        view_history_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId',
    sValidator('param', v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    sValidator('param', v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    sValidator(
      'param',
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    sValidator(
      'param',
      v.object({
        proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)),
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    sValidator('param', v.object({ proposalId: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    sValidator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    sValidator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    sValidator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    sValidator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt/cose',
    sValidator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
        identity_type: v.optional(IdentityTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    sValidator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    sValidator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/info',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-app',
    sValidator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        case: v.optional(JavascriptAppCaseSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    sValidator('param', v.object({ moduleName: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/jwk',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members/:memberId',
    sValidator(
      'param',
      v.object({
        memberId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    sValidator(
      'param',
      v.object({ transactionId: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)) }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/),
          v.maxCodePoints(3552),
        ),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), 'latest') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    sValidator(
      'query',
      v.object({
        'api-version': v.optional(v.string(), 'latest'),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
