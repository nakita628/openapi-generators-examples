import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const crmHandler = new Hono()
  .get(
    '/crm/limits/2026-09/associations/labels',
    sValidator(
      'query',
      z.object({
        fromObjectTypeId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        toObjectTypeId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/associations/records/from', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/to',
    sValidator('param', z.object({ fromObjectTypeId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/:toObjectTypeId',
    sValidator(
      'param',
      z.object({
        fromObjectTypeId: z.string().meta({ examples: [null] }),
        toObjectTypeId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/calculated-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-object-types', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/pipelines', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/records', (c) => { throw new Error('Not implemented') })
