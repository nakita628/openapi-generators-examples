import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(ReportModelGetSchema).array()) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all reports',
      tags: ['reports'],
    }),
    validator('header', type({ 'x-fields?': 'string' })),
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
    validator('header', type({ 'x-fields?': 'string' })),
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
    validator('param', type({ report_id: 'string' })),
    validator('header', type({ 'x-fields?': 'string' })),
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
    validator('param', type({ report_id: 'string' })),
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
    validator('param', type({ report_id: 'string' })),
    validator('header', type({ 'x-fields?': 'string' })),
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
    validator('param', type({ report_id: 'string' })),
    validator(
      'query',
      type({
        delivery_method: "'download' | 'email'",
        'email?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
