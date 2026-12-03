import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    sValidator(
      'query',
      type({
        'redirectUrl?': 'string',
        workspaceId: 'string',
        'typebotId?': 'string',
        'blockId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    sValidator('query', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
