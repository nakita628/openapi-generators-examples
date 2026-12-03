import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiKeyHandler = new Hono()
  .get('/api-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api-key',
    sValidator(
      'json',
      v.object({
        'role-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('IAM API Key Role ID'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('IAM API Key Name'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api-key/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api-key/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
