import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const crmHandler = new Hono()
  .get(
    '/crm/limits/2026-09/associations/labels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectTypeId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          toObjectTypeId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ fromObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/:toObjectTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          toObjectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/calculated-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-object-types', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/pipelines', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/records', (c) => { throw new Error('Not implemented') })
