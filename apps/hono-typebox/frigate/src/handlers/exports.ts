import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchExportBodySchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
} from '../components'

export const exportsHandler = new Hono()
  .get(
    '/exports',
    tbValidator(
      'query',
      Type.Object({
        export_case_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        cameras: Type.Optional(Type.Union([Type.String(), Type.Null()], { default: 'all' })),
        start_date: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        end_date: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/exports/batch', tbValidator('json', BatchExportBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/exports/:export_id',
    tbValidator('param', Type.Object({ export_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/exports/delete', tbValidator('json', ExportBulkDeleteBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/reassign', tbValidator('json', ExportBulkReassignBodySchema), (c) => { throw new Error('Not implemented') })
