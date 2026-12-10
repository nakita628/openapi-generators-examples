import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IdentityTypeSchema, JavascriptAppCaseSchema, TransactionIdSchema } from '../components'

export const govHandler = new Hono()
  .get('/gov/api', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gov/commit',
    sValidator(
      'query',
      type({
        'api-version?': 'string',
        'view_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view_history_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gov/members/proposals', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gov/members/proposals/:proposalId',
    sValidator('param', type({ proposalId: type('string').and(/^[a-f0-9]{64}$/) })),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    sValidator('param', type({ proposalId: type('string').and(/^[a-f0-9]{64}$/) })),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    sValidator(
      'param',
      type({
        proposalId: type('string').and(/^[a-f0-9]{64}$/),
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    sValidator(
      'param',
      type({
        proposalId: type('string').and(/^[a-f0-9]{64}$/),
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    sValidator('param', type({ proposalId: type('string').and(/^[a-f0-9]{64}$/) })),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    sValidator(
      'param',
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    sValidator(
      'param',
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    sValidator(
      'param',
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    sValidator('query', type({ 'api-version?': 'string', transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt/cose',
    sValidator(
      'query',
      type({
        'api-version?': 'string',
        transaction_id: TransactionIdSchema,
        'identity_type?': IdentityTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    sValidator(
      'param',
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    sValidator(
      'param',
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gov/service/info', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gov/service/javascript-app',
    sValidator('query', type({ 'api-version?': 'string', 'case?': JavascriptAppCaseSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    sValidator('param', type({ moduleName: 'string' })),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gov/service/jwk', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/gov/service/members', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gov/service/members/:memberId',
    sValidator(
      'param',
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gov/service/nodes', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gov/service/nodes/:nodeId',
    sValidator(
      'param',
      type({
        nodeId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    sValidator('param', type({ transactionId: type('string').and(/^[0-9]+\.[0-9]+$/) })),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gov/service/users', sValidator('query', type({ 'api-version?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gov/service/users/:userId',
    sValidator(
      'param',
      type({
        userId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
      }),
    ),
    sValidator('query', type({ 'api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    sValidator('query', type({ 'api-version?': 'string', transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
