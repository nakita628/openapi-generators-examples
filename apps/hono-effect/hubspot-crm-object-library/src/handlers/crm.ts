import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const crmHandler = new Hono()
  .get('/crm/object-library/2026-09/enablement', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/object-library/2026-09/enablement/:objectTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
