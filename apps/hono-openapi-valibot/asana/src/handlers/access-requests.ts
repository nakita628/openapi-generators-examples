import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: v.array(AccessRequestResponseSchema) }))),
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
      v.object({
        target: v.string(),
        user: v.optional(v.string()),
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['approval_status', 'message', 'requester', 'requester.name', 'target']),
            ),
          ),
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
              schema: resolver(v.partial(v.object({ data: AccessRequestResponseSchema }))),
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
    validator('json', v.partial(v.object({ data: AccessRequestCreateRequestSchema }))),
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
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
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
    validator('param', v.object({ access_request_gid: v.string() })),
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
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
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
    validator('param', v.object({ access_request_gid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
