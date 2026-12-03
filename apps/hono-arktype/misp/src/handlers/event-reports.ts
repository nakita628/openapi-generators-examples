import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EventIdSchema,
  EventReportIdSchema,
  EventReportNoIdSchema,
  UUIDSchema,
} from '../components'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    sValidator('param', type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/add/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    sValidator('json', EventReportNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/edit/:eventReportId',
    sValidator('param', type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId',
    sValidator('param', type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    sValidator(
      'param',
      type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema), hardDelete: "'0' | '1'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/restore/:eventReportId',
    sValidator('param', type({ eventReportId: type(EventReportIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eventReports/index', (c) => { throw new Error('Not implemented') })
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    sValidator('json', type({ 'url?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
