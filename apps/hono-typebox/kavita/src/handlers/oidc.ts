import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    tbValidator('query', Type.Object({ returnUrl: Type.Optional(Type.String({ default: '/' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Oidc/logout', (c) => { throw new Error('Not implemented') })
