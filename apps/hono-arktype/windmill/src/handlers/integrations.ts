import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const integrationsHandler = new Hono()
  .get('/integrations/hub/list', sValidator('query', type({ 'kind?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/integrations/hub/:app/meta', sValidator('param', type({ app: 'string' })), (c) => { throw new Error('Not implemented') })
