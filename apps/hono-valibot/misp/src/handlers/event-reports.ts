import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  EventIdSchema,
  EventReportIdSchema,
  EventReportNoIdSchema,
  UUIDSchema,
} from '../components'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    sValidator('param', v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/add/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', EventReportNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/edit/:eventReportId',
    sValidator('param', v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId',
    sValidator('param', v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    sValidator(
      'param',
      v.object({
        eventReportId: v.union([EventReportIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/restore/:eventReportId',
    sValidator('param', v.object({ eventReportId: v.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eventReports/index', (c) => { throw new Error('Not implemented') })
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://domain.example/blogpost/123.pdf'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
