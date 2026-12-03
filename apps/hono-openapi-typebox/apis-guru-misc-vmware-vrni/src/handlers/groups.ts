import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorSchema,
  ApplicationSchema,
  ApplicationRequestSchema,
  PagedListResponseSchema,
  TierSchema,
  TierListResponseSchema,
  TierRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const groupsHandler = new Hono()
  .get(
    '/groups/applications',
    describeRoute({
      description: 'List applications',
      operationId: 'listApplications',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PagedListResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '10',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          start_time: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end_time: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create an application',
      tags: ['Applications'],
    }),
    validator('json', toStandardSchemaV1(ApplicationRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TierListResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TierSchema)) },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(TierRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TierSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), 'tier-id': Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), 'tier-id': Type.String() })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TierSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ 'tier-id': Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
