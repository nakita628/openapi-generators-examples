import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const githubHandler = new Hono()
  .get('/github', (c) => { throw new Error('Not implemented') })
  .get('/github/applications', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/callback',
    sValidator(
      'query',
      type({
        'code?': 'string',
        'state?': 'string',
        'error?': 'string',
        'error_description?': 'string',
        'error_uri?': 'string',
      }),
    ),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/emails', (c) => { throw new Error('Not implemented') })
  .get('/github/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/link',
    sValidator('query', type({ 'transactionId?': 'string', 'redirectUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/github/link', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/login',
    sValidator('query', type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/redeploy',
    sValidator(
      'header',
      type({ 'user-agent?': 'string', 'x-github-event?': 'string', 'x-hub-signature?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/signup',
    sValidator('query', type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/signup',
    sValidator(
      'query',
      type({
        'transactionId?': 'string',
        'name?': 'string',
        'otherId?': 'string',
        'otherEmail?': 'string',
        'password?': 'string',
        'autoLink?': 'string',
        'terms?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/username', (c) => { throw new Error('Not implemented') })
