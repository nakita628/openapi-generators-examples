import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const crmHandler = new Hono()
  .get(
    '/crm/limits/2026-09/associations/labels',
    tbValidator(
      'query',
      Type.Object({
        fromObjectTypeId: Type.Optional(Type.String({ examples: [null] })),
        toObjectTypeId: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/associations/records/from', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/to',
    tbValidator('param', Type.Object({ fromObjectTypeId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/:toObjectTypeId',
    tbValidator(
      'param',
      Type.Object({
        fromObjectTypeId: Type.String({ examples: [null] }),
        toObjectTypeId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/calculated-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-object-types', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/pipelines', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/records', (c) => { throw new Error('Not implemented') })
