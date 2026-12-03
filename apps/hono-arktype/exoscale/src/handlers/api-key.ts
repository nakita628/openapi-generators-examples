import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiKeyHandler = new Hono()
  .get('/api-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api-key',
    sValidator(
      'json',
      type({
        'role-id': type('string.uuid').describe('IAM API Key Role ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM API Key Name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api-key/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api-key/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
