import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    sValidator(
      'query',
      v.object({ app_identifiant: v.string(), collector_key: v.string(), invoice: v.file() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/vies/:siren', sValidator('param', v.object({ siren: v.string() })), (c) => { throw new Error('Not implemented') })
