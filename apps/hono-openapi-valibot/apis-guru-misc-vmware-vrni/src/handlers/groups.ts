import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiErrorSchema,
  ApplicationSchema,
  ApplicationRequestSchema,
  PagedListResponseSchema,
  TierSchema,
  TierListResponseSchema,
  TierRequestSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups/applications',
    describeRoute({
      description: 'List applications',
      operationId: 'listApplications',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PagedListResponseSchema) },
            results: {
              examples: {
                response: {
                  value: [{ entity_id: '18230:561:271275765', entity_type: 'Application' }],
                },
              },
            },
            total_count: { examples: { response: { value: 1 } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List applications',
      tags: ['Applications'],
    }),
    validator(
      'query',
      v.object({
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/applications',
    describeRoute({
      description:
        'Application is a group of tiers. A tier is a group of virtual machines based on membership criteria. Tiers are bound to single\napplication. An application name is unique and should not conflict with another application name.',
      operationId: 'addApplication',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(ApplicationSchema) },
            create_time: { examples: { response: { value: 1509410056733 } } },
            created_by: { examples: { response: { value: 'admin@local' } } },
            entity_id: { examples: { response: { value: '18230:561:271275765' } } },
            entity_type: { examples: { response: { value: 'Application' } } },
            last_modified_by: { examples: { response: { value: '' } } },
            last_modified_time: { examples: { response: { value: 0 } } },
            name: { examples: { response: { value: 'App-1' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create an application',
      tags: ['Applications'],
    }),
    validator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id',
    describeRoute({
      description: 'Show application details',
      operationId: 'getApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApplicationSchema) },
            create_time: { examples: { response: { value: 1509410056733 } } },
            created_by: { examples: { response: { value: 'admin@local' } } },
            entity_id: { examples: { response: { value: '18230:561:271275765' } } },
            entity_type: { examples: { response: { value: 'Application' } } },
            last_modified_by: { examples: { response: { value: '' } } },
            last_modified_time: { examples: { response: { value: 0 } } },
            name: { examples: { response: { value: 'App-1' } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show application details',
      tags: ['Applications'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/applications/:id',
    describeRoute({
      description:
        'Deleting an application deletes all the tiers of the application along with the application',
      operationId: 'deleteApplication',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete an application',
      tags: ['Applications'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id/tiers',
    describeRoute({
      description: 'List tiers of an application',
      operationId: 'listApplicationTiers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TierListResponseSchema) },
            results: {
              examples: {
                response: {
                  value: [
                    {
                      application: { entity_id: '18230:561:271275765', entity_type: 'Application' },
                      entity_id: '18230:562:1266458745',
                      entity_type: 'Tier',
                      group_membership_criteria: [
                        {
                          membership_type: 'SearchMembershipCriteria',
                          search_membership_criteria: {
                            entity_type: 'VirtualMachine',
                            filter: "security_groups.entity_id = '18230:82:604573173'",
                          },
                        },
                      ],
                      name: 'tier-1',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List tiers of an application',
      tags: ['Applications'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/applications/:id/tiers',
    describeRoute({
      description:
        'Create a tier of an application by with specified membership criteria. The membership criteria id defined in terms of\nvirtual machines or ip addresses/subnet. Please refer to API Guide on how to construct membership criteria.',
      operationId: 'addTier',
      responses: {
        '201': {
          content: {
            application: {
              examples: {
                response: {
                  value: { entity_id: '18230:561:271275765', entity_type: 'Application' },
                },
              },
            },
            'application/json': { schema: resolver(TierSchema) },
            entity_id: { examples: { response: { value: '18230:562:1266458745' } } },
            entity_type: { examples: { response: { value: 'Tier' } } },
            group_membership_criteria: {
              examples: {
                response: {
                  value: [
                    {
                      membership_type: 'SearchMembershipCriteria',
                      search_membership_criteria: {
                        entity_type: 'VirtualMachine',
                        filter: "security_groups.entity_id = '18230:82:604573173'",
                      },
                    },
                  ],
                },
              },
            },
            name: { examples: { response: { value: 'tier-1' } } },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create tier in application',
      tags: ['Applications'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', TierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id/tiers/:tier-id',
    describeRoute({
      description: 'Show tier details',
      operationId: 'getApplicationTier',
      responses: {
        '200': {
          content: {
            application: {
              examples: {
                response: {
                  value: { entity_id: '18230:561:271275765', entity_type: 'Application' },
                },
              },
            },
            'application/json': { schema: resolver(TierSchema) },
            entity_id: { examples: { response: { value: '18230:562:1266458745' } } },
            entity_type: { examples: { response: { value: 'Tier' } } },
            group_membership_criteria: {
              examples: {
                response: {
                  value: [
                    {
                      membership_type: 'SearchMembershipCriteria',
                      search_membership_criteria: {
                        entity_type: 'VirtualMachine',
                        filter: "security_groups.entity_id = '18230:82:604573173'",
                      },
                    },
                  ],
                },
              },
            },
            name: { examples: { response: { value: 'tier-1' } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show tier details',
      tags: ['Applications'],
    }),
    validator('param', v.object({ id: v.string(), 'tier-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/applications/:id/tiers/:tier-id',
    describeRoute({
      description: 'Delete tier of an application',
      operationId: 'deleteTier',
      responses: {
        '204': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete tier',
      tags: ['Applications'],
    }),
    validator('param', v.object({ id: v.string(), 'tier-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/tiers/:tier-id',
    describeRoute({
      description: 'Show tier details',
      operationId: 'getTier',
      responses: {
        '200': {
          content: {
            application: {
              examples: {
                response: {
                  value: { entity_id: '18230:561:271275765', entity_type: 'Application' },
                },
              },
            },
            'application/json': { schema: resolver(TierSchema) },
            entity_id: { examples: { response: { value: '18230:562:1266458745' } } },
            entity_type: { examples: { response: { value: 'Tier' } } },
            group_membership_criteria: {
              examples: {
                response: {
                  value: [
                    {
                      membership_type: 'SearchMembershipCriteria',
                      search_membership_criteria: {
                        entity_type: 'VirtualMachine',
                        filter: "security_groups.entity_id = '18230:82:604573173'",
                      },
                    },
                  ],
                },
              },
            },
            name: { examples: { response: { value: 'tier-1' } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show tier details',
      tags: ['Applications'],
    }),
    validator('param', v.object({ 'tier-id': v.string() })),
    validator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
