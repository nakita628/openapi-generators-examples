import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    tbValidator(
      'query',
      Type.Object({
        app_identifiant: Type.String(),
        collector_key: Type.String(),
        invoice: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/vies/:siren',
    tbValidator('param', Type.Object({ siren: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
