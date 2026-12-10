import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { IdentityTypeSchema, JavascriptAppCaseSchema, TransactionIdSchema } from '../components'

export const govHandler = new Hono()
  .get(
    '/gov/api',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/commit',
    tbValidator(
      'query',
      Type.Object({
        'api-version': Type.Optional(Type.String({ default: 'latest' })),
        view_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view_history_since: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId',
    tbValidator('param', Type.Object({ proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    tbValidator('param', Type.Object({ proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    tbValidator(
      'param',
      Type.Object({
        proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }),
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    tbValidator(
      'param',
      Type.Object({
        proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }),
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    tbValidator('param', Type.Object({ proposalId: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/proposals:create',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/members/state-digests/:memberId',
    tbValidator(
      'param',
      Type.Object({
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    tbValidator(
      'param',
      Type.Object({
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    tbValidator(
      'param',
      Type.Object({
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt',
    tbValidator(
      'query',
      Type.Object({
        'api-version': Type.Optional(Type.String({ default: 'latest' })),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/receipt/cose',
    tbValidator(
      'query',
      Type.Object({
        'api-version': Type.Optional(Type.String({ default: 'latest' })),
        transaction_id: TransactionIdSchema,
        identity_type: Type.Optional(IdentityTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    tbValidator(
      'param',
      Type.Object({
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    tbValidator(
      'param',
      Type.Object({
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/constitution',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/info',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-app',
    tbValidator(
      'query',
      Type.Object({
        'api-version': Type.Optional(Type.String({ default: 'latest' })),
        case: Type.Optional(JavascriptAppCaseSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    tbValidator('param', Type.Object({ moduleName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/join-policy',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/jwk',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/members/:memberId',
    tbValidator(
      'param',
      Type.Object({
        memberId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({
        nodeId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/commit',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/transactions/:transactionId',
    tbValidator(
      'param',
      Type.Object({ transactionId: Type.String({ pattern: '^[0-9]+\\.[0-9]+$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users',
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/service/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({
          pattern: '^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$',
          maxLength: 3552,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ 'api-version': Type.Optional(Type.String({ default: 'latest' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gov/tx',
    tbValidator(
      'query',
      Type.Object({
        'api-version': Type.Optional(Type.String({ default: 'latest' })),
        transaction_id: TransactionIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
