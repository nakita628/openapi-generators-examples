import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates',
    describeRoute({
      description: 'Returns the compact status update records for all updates on the object.',
      operationId: 'getStatusesForObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(StatusUpdateCompactSchema).exactOptional() }),
              ),
            },
          },
          description: "Successfully retrieved the specified object's status updates.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get status updates from an object',
      tags: ['Status updates'],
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
        parent: z.string(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_updates',
    describeRoute({
      description:
        'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
      operationId: 'createStatusForObject',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully created a new status update.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a status update',
      tags: ['Status updates'],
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
    validator('json', z.object({ data: StatusUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_updates/:status_gid',
    describeRoute({
      description: 'Returns the complete record for a single status update.',
      operationId: 'getStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
            },
          },
          description: "Successfully retrieved the specified object's status updates.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a status update',
      tags: ['Status updates'],
    }),
    validator('param', z.object({ status_gid: z.string() })),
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
  .delete(
    '/status_updates/:status_gid',
    describeRoute({
      description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
      operationId: 'deleteStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully deleted the specified status.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete a status update',
      tags: ['Status updates'],
    }),
    validator('param', z.object({ status_gid: z.string() })),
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
