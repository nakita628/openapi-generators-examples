import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AllocationResponseSchema,
  AllocationRequestSchema,
  EmptyResponseSchema,
  NextPageSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const allocationsHandler = new Hono()
  .get(
    '/allocations/:allocation_gid',
    describeRoute({
      summary: 'Get an allocation',
      description: 'Returns the complete allocation record for a single allocation.',
      tags: ['Allocations'],
      operationId: 'getAllocation',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single allocation.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AllocationResponseSchema.exactOptional() })),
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
    validator('param', z.object({ allocation_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/allocations/:allocation_gid',
    describeRoute({
      summary: 'Update an allocation',
      description:
        'An existing allocation can be updated by making a PUT request on the URL for\nthat allocation. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated allocation record.',
      tags: ['Allocations'],
      operationId: 'updateAllocation',
      responses: {
        '200': {
          description: 'Successfully updated the allocation.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AllocationResponseSchema.exactOptional() })),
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
    validator('param', z.object({ allocation_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: AllocationRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allocations/:allocation_gid',
    describeRoute({
      summary: 'Delete an allocation',
      description:
        'A specific, existing allocation can be deleted by making a DELETE request on the URL for that allocation.\n\nReturns an empty data record.',
      tags: ['Allocations'],
      operationId: 'deleteAllocation',
      responses: {
        '200': {
          description: 'Successfully deleted the specified allocation.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
    validator('param', z.object({ allocation_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/allocations',
    describeRoute({
      summary: 'Get multiple allocations',
      description:
        'Returns a list of allocations filtered to a specific project, user or placeholder.',
      tags: ['Allocations'],
      operationId: 'getAllocations',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested allocations.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(AllocationResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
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
        opt_pretty: z.stringbool().exactOptional(),
        parent: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'resource_subtype',
                'start_date',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allocations',
    describeRoute({
      summary: 'Create an allocation',
      description:
        'Creates a new allocation.\n\nReturns the full record of the newly created allocation.',
      tags: ['Allocations'],
      operationId: 'createAllocation',
      responses: {
        '201': {
          description: 'Successfully created a new allocation.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: AllocationResponseSchema.exactOptional() })),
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
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        data: z
          .intersection(
            AllocationRequestSchema,
            z
              .looseObject({})
              .refine((val) =>
                ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in val),
              ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
