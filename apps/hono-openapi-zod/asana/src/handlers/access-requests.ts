import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(
                z.object({ data: z.array(AccessRequestResponseSchema).exactOptional() }),
              ),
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
      z.object({
        target: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['approval_status', 'message', 'requester', 'requester.name', 'target']),
            ),
          )
          .exactOptional(),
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
              schema: resolver(z.object({ data: AccessRequestResponseSchema.exactOptional() })),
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
    validator('json', z.object({ data: AccessRequestCreateRequestSchema.exactOptional() })),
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
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
    validator('param', z.object({ access_request_gid: z.string() })),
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
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
    validator('param', z.object({ access_request_gid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
