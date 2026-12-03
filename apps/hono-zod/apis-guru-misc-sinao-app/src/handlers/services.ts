import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    sValidator(
      'query',
      z.object({ app_identifiant: z.string(), collector_key: z.string(), invoice: z.file() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/vies/:siren', sValidator('param', z.object({ siren: z.string() })), (c) => { throw new Error('Not implemented') })
