import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountApiKeyCreateRequestSchema, AccountApiKeyUpdateRequestSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get('/api_key', sValidator('query', v.partial(v.object({ account_id: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/api_key',
    sValidator('query', v.partial(v.object({ account_id: v.string() }))),
    sValidator('json', AccountApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      v.object({ api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)) }),
    ),
    sValidator('query', v.partial(v.object({ account_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      v.object({ api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)) }),
    ),
    sValidator('query', v.partial(v.object({ account_id: v.string() }))),
    sValidator('json', AccountApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      v.object({ api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)) }),
    ),
    sValidator('query', v.partial(v.object({ account_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
