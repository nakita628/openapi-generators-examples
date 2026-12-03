import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NamespaceSchema } from '../components'

export const namespaceHandler = new Hono()
  .post(
    '/namespace',
    sValidator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/namespace/:namespaceName',
    sValidator('param', type({ namespaceName: 'string' })),
    sValidator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/namespace/:namespaceName',
    sValidator('param', type({ namespaceName: 'string' })),
    sValidator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    sValidator('json', NamespaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/namespace/:namespaceName',
    sValidator('param', type({ namespaceName: 'string' })),
    sValidator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    sValidator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
