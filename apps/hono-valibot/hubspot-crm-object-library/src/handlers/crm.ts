import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const crmHandler = new Hono()
  .get('/crm/object-library/2026-09/enablement', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/object-library/2026-09/enablement/:objectTypeId',
    sValidator(
      'param',
      v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
