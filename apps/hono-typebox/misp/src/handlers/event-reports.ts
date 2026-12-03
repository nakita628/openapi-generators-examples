import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  EventIdSchema,
  EventReportIdSchema,
  EventReportNoIdSchema,
  UUIDSchema,
} from '../components'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    tbValidator(
      'param',
      Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/add/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    tbValidator('json', EventReportNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/edit/:eventReportId',
    tbValidator(
      'param',
      Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId',
    tbValidator(
      'param',
      Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    tbValidator(
      'param',
      Type.Object({
        eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]),
        hardDelete: Type.Union([Type.Literal('0'), Type.Literal('1')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/restore/:eventReportId',
    tbValidator(
      'param',
      Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eventReports/index', (c) => { throw new Error('Not implemented') })
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    tbValidator(
      'json',
      Type.Object({
        url: Type.Optional(Type.String({ examples: ['https://domain.example/blogpost/123.pdf'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
