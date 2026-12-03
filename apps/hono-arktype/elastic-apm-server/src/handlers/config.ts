import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    sValidator('query', type({ 'service.name': 'string', 'service.environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/v1/agents',
    sValidator(
      'json',
      type({
        'CAPTURE_BODY?': 'string',
        service: type({ 'environment?': 'string', name: 'string' }),
        '+': 'delete',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/config/v1/rum/agents', (c) => { throw new Error('Not implemented') })
