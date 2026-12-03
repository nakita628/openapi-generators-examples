import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NamespaceSchema } from '../components'

export const namespaceHandler = new Hono()
  .post(
    '/namespace',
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
    '/namespace/:namespaceName',
    tbValidator('param', Type.Object({ namespaceName: Type.String() })),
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
    '/namespace/:namespaceName',
    tbValidator('param', Type.Object({ namespaceName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    tbValidator('json', NamespaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/namespace/:namespaceName',
    tbValidator('param', Type.Object({ namespaceName: Type.String() })),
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
