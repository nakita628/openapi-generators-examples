import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReportModelFullGenerateSchema,
  ReportModelGetSchema,
  ReportModelPostSchema,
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

export const reportsHandler = new Hono()
  .get(
    '/reports',
    describeRoute({
      description: 'Return the list of reports\n\n**Permission required:** read_reports',
      operationId: 'get_reports_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ReportModelGetSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all reports',
      tags: ['reports'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports',
    describeRoute({
      description: 'Create a new report\n\n**Permission required:** edit_reports',
      operationId: 'post_reports_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReportModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '405': { description: 'Missing fields' },
      },
      summary: 'Create report',
      tags: ['reports'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReportModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/generate',
    describeRoute({
      description:
        '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
      operationId: 'post_generate_report_resource',
      responses: { '403': { description: 'Permission insufficient' } },
      summary: 'Generate report based on input',
      tags: ['reports'],
    }),
    validator('json', toStandardSchemaV1(ReportModelFullGenerateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id',
    describeRoute({
      description: 'Return report attributes\n\n**Permission required:** read_reports',
      operationId: 'get_report_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReportModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Report Not Found' },
      },
      summary: 'Get report',
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/:report_id',
    describeRoute({
      description:
        'Delete the given report.\n\n**WARNING** This will completely remove the report, this is not recoverable\n\n**Permission required:** edit_reports',
      operationId: 'delete_report_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Report Not Found' },
      },
      summary: 'Delete a report',
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reports/:report_id',
    describeRoute({
      description:
        'Modify the report with the given arguments\n\n**Permission required:** edit_reports',
      operationId: 'patch_report_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReportModelPostSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Report Not Found' },
      },
      summary: 'Update report',
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReportModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:report_id/generate',
    describeRoute({
      description:
        '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
      operationId: 'post_generate_report_id_resource',
      responses: {
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Generate report based on report id',
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delivery_method: Type.Union([Type.Literal('download'), Type.Literal('email')]),
          email: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
