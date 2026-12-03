import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    ),
    validator('json', toStandardSchemaV1(EventReportNoIdSchema)),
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
      toStandardSchemaV1(
        Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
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
      toStandardSchemaV1(
        Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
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
      toStandardSchemaV1(
        Type.Object({
          eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]),
          hardDelete: Type.Union([Type.Literal('0'), Type.Literal('1')]),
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
      toStandardSchemaV1(
        Type.Object({ eventReportId: Type.Union([EventReportIdSchema, UUIDSchema]) }),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          url: Type.Optional(
            Type.String({ examples: ['https://domain.example/blogpost/123.pdf'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
