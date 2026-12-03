import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PublicExportRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/exports/2026-09/export/async',
    tbValidator('json', PublicExportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/async/tasks/:taskId/status',
    tbValidator(
      'param',
      Type.Object({
        taskId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/:exportId',
    tbValidator(
      'param',
      Type.Object({
        exportId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
