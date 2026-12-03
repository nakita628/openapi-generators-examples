import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  AccessRequestResponseSchema,
  AccessRequestCreateRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const accessRequestsHandler = new Hono()
  .get(
    '/access_requests',
    describeRoute({
      summary: 'Get access requests',
      description:
        'Returns the pending access requests for a target object or a target object filtered by user.',
      tags: ['Access requests'],
      operationId: 'getAccessRequests',
      responses: {
        '200': {
          description: 'Successfully retrieved access requests.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(AccessRequestResponseSchema).array() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      type({
        target: 'string',
        'user?': 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'approval_status' | 'message' | 'requester' | 'requester.name' | 'target'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests',
    describeRoute({
      summary: 'Create an access request',
      description:
        'Submits a new access request for a private object. Currently supports projects and portfolios.',
      operationId: 'createAccessRequest',
      tags: ['Access requests'],
      responses: {
        '201': {
          description: 'Successfully created a new access request.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': AccessRequestResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('json', type({ 'data?': AccessRequestCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/approve',
    describeRoute({
      summary: 'Approve an access request',
      description: 'Approves an access request for a target object.',
      tags: ['Access requests'],
      operationId: 'approveAccessRequest',
      responses: {
        '200': {
          description: 'Successfully approved an access request.',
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
    validator('param', type({ access_request_gid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/reject',
    describeRoute({
      summary: 'Reject an access request',
      description: 'Rejects an access request for a target object.',
      tags: ['Access requests'],
      operationId: 'rejectAccessRequest',
      responses: {
        '200': {
          description: 'Successfully rejected an access request.',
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
    validator('param', type({ access_request_gid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
