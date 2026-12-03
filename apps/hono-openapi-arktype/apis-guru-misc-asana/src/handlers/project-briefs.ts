import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  BadGatewayResponse,
  BadRequestResponse,
  ForbiddenResponse,
  GatewayTimeoutResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
  ServiceUnavailableResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const projectBriefsHandler = new Hono()
  .get(
    '/project_briefs/:project_brief_gid',
    describeRoute({
      description: 'Get the full record for a project brief.',
      operationId: 'getProjectBrief',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': ProjectBriefResponseSchema })) },
          },
          description: 'Successfully retrieved the record for a project brief.',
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
      summary: 'Get a project brief',
      tags: ['Project briefs'],
    }),
    validator('param', type({ project_brief_gid: 'string' })),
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
  .put(
    '/project_briefs/:project_brief_gid',
    describeRoute({
      description:
        'An existing project brief can be updated by making a PUT request on the URL for\nthat project brief. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated project brief record.',
      operationId: 'updateProjectBrief',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': ProjectBriefResponseSchema })) },
          },
          description: 'Successfully updated the project brief.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a project brief',
      tags: ['Project briefs'],
    }),
    validator('param', type({ project_brief_gid: 'string' })),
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
    validator('json', type({ 'data?': ProjectBriefRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_briefs/:project_brief_gid',
    describeRoute({
      description: 'Deletes a specific, existing project brief.\n\nReturns an empty data record.',
      operationId: 'deleteProjectBrief',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
          description: 'Successfully deleted the specified project brief.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete a project brief',
      tags: ['Project briefs'],
    }),
    validator('param', type({ project_brief_gid: 'string' })),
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
