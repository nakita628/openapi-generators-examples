import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ data: OrganizationExportCompactSchema.exactOptional() })),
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
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ data: OrganizationExportRequestSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: OrganizationExportCompactSchema.exactOptional() })),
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
    validator('param', z.object({ organization_export_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
