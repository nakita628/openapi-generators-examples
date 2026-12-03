import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NamespaceSchema } from '../components'

export const namespaceHandler = new Hono()
  .post(
    '/namespace',
    sValidator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/namespace/:namespaceName',
    sValidator('param', v.object({ namespaceName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          next_token: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'x-nomad-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/namespace/:namespaceName',
    sValidator('param', v.object({ namespaceName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    sValidator('json', NamespaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/namespace/:namespaceName',
    sValidator('param', v.object({ namespaceName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
