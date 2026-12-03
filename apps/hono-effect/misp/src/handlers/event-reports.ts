import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  EventIdSchema,
  EventReportIdSchema,
  EventReportNoIdSchema,
  UUIDSchema,
} from '../components'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/add/:eventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventReportNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/edit/:eventReportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]),
          hardDelete: Schema.Literals(['0', '1']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/restore/:eventReportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/eventReports/index', (c) => { throw new Error('Not implemented') })
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://domain.example/blogpost/123.pdf'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
