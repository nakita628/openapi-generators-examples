import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ReportModelFullGenerateSchema,
  ReportModelGetSchema,
  ReportModelPostSchema,
} from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    describeRoute({
      description: 'Return the list of reports\n\n**Permission required:** read_reports',
      operationId: 'get_reports_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ReportModelGetSchema)) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all reports',
      tags: ['reports'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports',
    describeRoute({
      description: 'Create a new report\n\n**Permission required:** edit_reports',
      operationId: 'post_reports_resource',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ReportModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '405': { description: 'Missing fields' },
      },
      summary: 'Create report',
      tags: ['reports'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', ReportModelPostSchema),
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
    validator('json', ReportModelFullGenerateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id',
    describeRoute({
      description: 'Return report attributes\n\n**Permission required:** read_reports',
      operationId: 'get_report_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Report Not Found' },
      },
      summary: 'Get report',
      tags: ['reports'],
    }),
    validator('param', z.object({ report_id: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ report_id: z.string() })),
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
          content: { 'application/json': { schema: resolver(ReportModelPostSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Report Not Found' },
      },
      summary: 'Update report',
      tags: ['reports'],
    }),
    validator('param', z.object({ report_id: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', ReportModelPostSchema),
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
    validator('param', z.object({ report_id: z.string() })),
    validator(
      'query',
      z.object({
        delivery_method: z.enum(['download', 'email']),
        email: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
