import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    sValidator(
      'query',
      type({ app_identifiant: 'string', collector_key: 'string', invoice: 'File' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/vies/:siren', sValidator('param', type({ siren: 'string' })), (c) => { throw new Error('Not implemented') })
