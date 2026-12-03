import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReportStatusQueryEnumSchema, ReportCreateSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(ReportStatusQueryEnumSchema)),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports', tbValidator('json', ReportCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id/download-url',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
