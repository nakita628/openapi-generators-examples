import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeyHandler = new Hono()
  .get('/api-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api-key',
    sValidator(
      'json',
      z.object({
        'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }),
        name: z.string().min(1).max(255).meta({ description: 'IAM API Key Name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api-key/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api-key/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
