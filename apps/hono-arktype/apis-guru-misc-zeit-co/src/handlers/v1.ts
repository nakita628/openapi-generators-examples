import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get('/v1/integrations/webhooks', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/integrations/webhooks',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('A name to assign to the webhook'),
        url: type('string').describe('The URL ZEIT will post to when events happen'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
