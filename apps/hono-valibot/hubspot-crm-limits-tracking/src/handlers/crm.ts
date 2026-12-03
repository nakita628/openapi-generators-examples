import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const crmHandler = new Hono()
  .get(
    '/crm/limits/2026-09/associations/labels',
    sValidator(
      'query',
      v.partial(
        v.object({
          fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/associations/records/from', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/to',
    sValidator(
      'param',
      v.object({ fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/:toObjectTypeId',
    sValidator(
      'param',
      v.object({
        fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/calculated-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-object-types', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/pipelines', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/records', (c) => { throw new Error('Not implemented') })
