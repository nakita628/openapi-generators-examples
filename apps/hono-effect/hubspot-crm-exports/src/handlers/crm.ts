import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PublicExportRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/exports/2026-09/export/async',
    sValidator('json', Schema.toStandardSchemaV1(PublicExportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/async/tasks/:taskId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/:exportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
