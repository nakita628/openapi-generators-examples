import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateApiKeyRequestSchema, UpdateApiKeyRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api-keys', sValidator('json', CreateApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api-keys/:api_key_id', sValidator('param', type({ api_key_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api-keys/:api_key_id',
    sValidator('param', type({ api_key_id: 'string' })),
    sValidator('json', UpdateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
