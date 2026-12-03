import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const batchHandler = new Hono()
  .get('/batch', (c) => { throw new Error('Not implemented') })
  .post(
    '/batch',
    sValidator(
      'json',
      type({
        domains: 'string[]',
        operation: "'whois' | 'check'",
        'options?': type({ 'format?': "'raw' | 'formatted' | 'json'" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/batch/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/batch/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
