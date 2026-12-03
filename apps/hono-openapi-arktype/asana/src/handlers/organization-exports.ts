import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OrganizationExportCompactSchema,
  OrganizationExportRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const organizationExportsHandler = new Hono()
  .post(
    '/organization_exports',
    describeRoute({
      summary: 'Create an organization export request',
      description:
        'This method creates a request to export an Organization. Asana will complete the export at some point after you create the request.',
      tags: ['Organization exports'],
      operationId: 'createOrganizationExport',
      responses: {
        '201': {
          description: 'Successfully created organization export request.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': OrganizationExportCompactSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_at' | 'download_url' | 'organization' | 'organization.name' | 'state'",
          ).array(),
        ),
      }),
    ),
    validator('json', type({ 'data?': OrganizationExportRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_exports/:organization_export_gid',
    describeRoute({
      summary: 'Get details on an org export request',
      description: 'Returns details of a previously-requested Organization export.',
      tags: ['Organization exports'],
      operationId: 'getOrganizationExport',
      responses: {
        '200': {
          description: 'Successfully retrieved organization export object.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': OrganizationExportCompactSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ organization_export_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_at' | 'download_url' | 'organization' | 'organization.name' | 'state'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
