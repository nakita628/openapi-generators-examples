import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EventIdSchema,
  EventReportIdSchema,
  EventReportNoIdSchema,
  UUIDSchema,
} from '../components'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    sValidator('param', z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/add/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', EventReportNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/edit/:eventReportId',
    sValidator('param', z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId',
    sValidator('param', z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    sValidator(
      'param',
      z.object({
        eventReportId: z.union([EventReportIdSchema, UUIDSchema]),
        hardDelete: z.enum(['0', '1']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/restore/:eventReportId',
    sValidator('param', z.object({ eventReportId: z.union([EventReportIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eventReports/index', (c) => { throw new Error('Not implemented') })
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      z.object({
        url: z
          .string()
          .meta({ examples: ['https://domain.example/blogpost/123.pdf'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
