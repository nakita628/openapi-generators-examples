import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReportModelFullGenerateSchema, ReportModelPostSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', ReportModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports/generate', tbValidator('json', ReportModelFullGenerateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/:report_id',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reports/:report_id',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', ReportModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:report_id/generate',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delivery_method: Type.Union([Type.Literal('download'), Type.Literal('email')]),
        email: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
