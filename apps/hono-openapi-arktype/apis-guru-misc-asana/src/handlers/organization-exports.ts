import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OrganizationExportCompactSchema,
  OrganizationExportRequestSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const organizationExportsHandler = new Hono()
  .post(
    '/organization_exports',
    describeRoute({
      description:
        'This method creates a request to export an Organization. Asana will complete the export at some point after you create the request.',
      operationId: 'createOrganizationExport',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': OrganizationExportCompactSchema })),
            },
          },
          description: 'Successfully created organization export request.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create an organization export request',
      tags: ['Organization exports'],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    validator('json', type({ 'data?': OrganizationExportRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_exports/:organization_export_gid',
    describeRoute({
      description: 'Returns details of a previously-requested Organization export.',
      operationId: 'getOrganizationExport',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': OrganizationExportCompactSchema })),
            },
          },
          description: 'Successfully retrieved organization export object.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get details on an org export request',
      tags: ['Organization exports'],
    }),
    validator('param', type({ organization_export_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
