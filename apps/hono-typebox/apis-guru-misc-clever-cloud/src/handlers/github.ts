import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const githubHandler = new Hono()
  .get('/github', (c) => { throw new Error('Not implemented') })
  .get('/github/applications', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/callback',
    tbValidator(
      'query',
      Type.Object({
        code: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        error: Type.Optional(Type.String()),
        error_description: Type.Optional(Type.String()),
        error_uri: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/emails', (c) => { throw new Error('Not implemented') })
  .get('/github/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/link',
    tbValidator(
      'query',
      Type.Object({
        transactionId: Type.Optional(Type.String()),
        redirectUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/github/link', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/login',
    tbValidator(
      'query',
      Type.Object({
        redirectUrl: Type.Optional(Type.String()),
        fromAuthorize: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/redeploy',
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(Type.String()),
        'x-github-event': Type.Optional(Type.String()),
        'x-hub-signature': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/signup',
    tbValidator(
      'query',
      Type.Object({
        redirectUrl: Type.Optional(Type.String()),
        fromAuthorize: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/signup',
    tbValidator(
      'query',
      Type.Object({
        transactionId: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        otherId: Type.Optional(Type.String()),
        otherEmail: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        autoLink: Type.Optional(Type.String()),
        terms: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/username', (c) => { throw new Error('Not implemented') })
