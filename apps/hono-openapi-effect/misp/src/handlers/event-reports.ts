import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EventIdSchema,
  EventReportIdSchema,
  EventReportNoIdSchema,
  UUIDSchema,
  DeleteEventReportResponseResponse,
  RestoreEventReportResponseResponse,
  EventReportImportFromUrlResponseResponse,
  EventReportResponseResponse,
  EventReportListResponseResponse,
  ApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    describeRoute({
      summary: 'Get event report by ID',
      operationId: 'viewEventReport',
      tags: ['Event Report'],
      responses: {
        '200': EventReportResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/add/:eventId',
    describeRoute({
      summary: 'Add Event Report',
      operationId: 'addEventReport',
      tags: ['Event Report'],
      responses: {
        '200': EventReportResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventReportNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/edit/:eventReportId',
    describeRoute({
      summary: 'Edit Event Report',
      operationId: 'editEventReport',
      tags: ['Event Report'],
      responses: {
        '200': EventReportResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId',
    describeRoute({
      summary: 'Delete Event Report',
      operationId: 'deleteEventReport',
      tags: ['Event Report'],
      responses: {
        '200': DeleteEventReportResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    describeRoute({
      summary: 'Hard Delete Event Report',
      operationId: 'hardDeleteEventReport',
      tags: ['Event Report'],
      responses: {
        '200': DeleteEventReportResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Restore Event Report',
      operationId: 'restoreEventReport',
      tags: ['Event Report'],
      responses: {
        '200': RestoreEventReportResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventReports/index',
    describeRoute({
      summary: 'Get event reports',
      operationId: 'indexEventReport',
      tags: ['Event Report'],
      responses: {
        '200': EventReportListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    describeRoute({
      summary: 'Import Report From URL',
      operationId: 'importFromURLEventReport',
      tags: ['Event Report'],
      responses: {
        '200': EventReportImportFromUrlResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    validator(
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
