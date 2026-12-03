import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oidcHandler = new Hono()
  .get('/Oidc/login', sValidator('query', type({ 'returnUrl?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/Oidc/logout', (c) => { throw new Error('Not implemented') })
