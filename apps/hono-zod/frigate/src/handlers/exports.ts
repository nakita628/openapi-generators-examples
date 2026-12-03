import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchExportBodySchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
} from '../components'

export const exportsHandler = new Hono()
  .get(
    '/exports',
    sValidator(
      'query',
      z.object({
        export_case_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        cameras: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .default('all')
          .exactOptional(),
        start_date: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        end_date: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/exports/batch', sValidator('json', BatchExportBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/exports/:export_id', sValidator('param', z.object({ export_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/exports/delete', sValidator('json', ExportBulkDeleteBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/reassign', sValidator('json', ExportBulkReassignBodySchema), (c) => { throw new Error('Not implemented') })
