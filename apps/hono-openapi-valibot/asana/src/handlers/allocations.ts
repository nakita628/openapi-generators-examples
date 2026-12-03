import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: AllocationResponseSchema }))),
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
    validator('param', v.object({ allocation_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: AllocationResponseSchema }))),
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
    validator('param', v.object({ allocation_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: AllocationRequestSchema }))),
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
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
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
    validator('param', v.object({ allocation_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
                v.partial(
                  v.object({ data: v.array(AllocationResponseSchema), next_page: NextPageSchema }),
                ),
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
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          parent: v.string(),
          assignee: v.string(),
          workspace: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          offset: v.string(),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: AllocationResponseSchema }))),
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
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          data: v.intersect([
            AllocationRequestSchema,
            v.pipe(
              v.looseObject({}),
              v.check((input) =>
                ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in input),
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
