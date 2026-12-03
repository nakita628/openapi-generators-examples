import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ACLPolicySchema, ACLTokenSchema, OneTimeTokenExchangeRequestSchema } from '../components'

export const aclHandler = new Hono()
  .post(
    '/acl/bootstrap',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/acl/policies',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/acl/policy/:policyName',
    tbValidator('param', Type.Object({ policyName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acl/policy/:policyName',
    tbValidator('param', Type.Object({ policyName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    tbValidator('json', ACLPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/acl/policy/:policyName',
    tbValidator('param', Type.Object({ policyName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/acl/token',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/acl/token/:tokenAccessor',
    tbValidator('param', Type.Object({ tokenAccessor: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acl/token/:tokenAccessor',
    tbValidator('param', Type.Object({ tokenAccessor: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    tbValidator('json', ACLTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/acl/token/:tokenAccessor',
    tbValidator('param', Type.Object({ tokenAccessor: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acl/token/onetime',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acl/token/onetime/exchange',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    tbValidator('json', OneTimeTokenExchangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/acl/tokens',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
