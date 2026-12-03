import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  InternalServerErrorResponse,
  BadGatewayResponse,
  ServiceUnavailableResponse,
  GatewayTimeoutResponse,
} from '../components'

export const projectBriefsHandler = new Hono()
  .get(
    '/project_briefs/:project_brief_gid',
    describeRoute({
      summary: 'Get a project brief',
      description: 'Get the full record for a project brief.',
      tags: ['Project briefs'],
      operationId: 'getProjectBrief',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a project brief.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': ProjectBriefResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '424': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '501': BadGatewayResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ project_brief_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project_briefs/:project_brief_gid',
    describeRoute({
      summary: 'Update a project brief',
      description:
        'An existing project brief can be updated by making a PUT request on the URL for\nthat project brief. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated project brief record.',
      tags: ['Project briefs'],
      operationId: 'updateProjectBrief',
      responses: {
        '200': {
          description: 'Successfully updated the project brief.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': ProjectBriefResponseSchema })) },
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
    validator('param', type({ project_brief_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
          ).array(),
        ),
      }),
    ),
    validator('json', type({ 'data?': ProjectBriefRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_briefs/:project_brief_gid',
    describeRoute({
      summary: 'Delete a project brief',
      description: 'Deletes a specific, existing project brief.\n\nReturns an empty data record.',
      tags: ['Project briefs'],
      operationId: 'deleteProjectBrief',
      responses: {
        '200': {
          description: 'Successfully deleted the specified project brief.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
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
    validator('param', type({ project_brief_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
