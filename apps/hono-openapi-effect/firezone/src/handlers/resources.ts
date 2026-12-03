import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ResourceCreateRequestSchema,
  ResourceResponseSchema,
  PoolMemberResponseSchema,
  PoolMemberPutRequestSchema,
  ProblemDetailsSchema,
  ResourceUpdateRequestSchema,
  ValidationProblemDetailsSchema,
  PoolMemberListResponseSchema,
  PoolMemberPatchRequestSchema,
  ResourceListResponseSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    describeRoute({
      operationId: 'PortalAPI.ResourceController.index',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                resources: {
                  summary: 'An IP Resource and a device pool',
                  value: {
                    data: [
                      {
                        address: '10.0.0.10',
                        address_description: 'Production Database',
                        filters: [{ ports: ['5432'], protocol: 'tcp' }],
                        id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
                        name: 'Prod DB',
                        site_id: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
                        type: 'ip',
                      },
                      {
                        address: null,
                        address_description: null,
                        device_membership_criteria: {
                          device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } },
                        },
                        filters: [],
                        id: '5f0d3c1a-8e2b-4b7d-9a6c-3e4f5a6b7c8d',
                        name: 'My Devices',
                        type: 'device_pool',
                      },
                    ],
                    metadata: { count: 2, limit: 10, next_page: null, prev_page: null },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceListResponseSchema)),
            },
          },
          description: 'Resource Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Resources',
      tags: ['Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          ip_stack: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources',
    describeRoute({
      operationId: 'PortalAPI.ResourceController.create',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                device_pool: {
                  summary: 'Device pool',
                  value: {
                    data: {
                      address: null,
                      address_description: null,
                      device_membership_criteria: {
                        device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } },
                      },
                      filters: [],
                      id: '5f0d3c1a-8e2b-4b7d-9a6c-3e4f5a6b7c8d',
                      name: 'My Devices',
                      type: 'device_pool',
                    },
                  },
                },
                ip: {
                  summary: 'IP Resource',
                  value: {
                    data: {
                      address: '10.0.0.10',
                      address_description: 'Production Database',
                      filters: [{ ports: ['5432'], protocol: 'tcp' }],
                      id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
                      name: 'Prod DB',
                      site_id: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
                      type: 'ip',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Resource Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Create Resource',
      tags: ['Resources'],
    }),
    validator('json', Schema.toStandardSchemaV1(ResourceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:id',
    describeRoute({
      operationId: 'PortalAPI.ResourceController.show',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                device_pool: {
                  summary: 'Device pool',
                  value: {
                    data: {
                      address: null,
                      address_description: null,
                      device_membership_criteria: {
                        device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } },
                      },
                      filters: [],
                      id: '5f0d3c1a-8e2b-4b7d-9a6c-3e4f5a6b7c8d',
                      name: 'My Devices',
                      type: 'device_pool',
                    },
                  },
                },
                ip: {
                  summary: 'IP Resource',
                  value: {
                    data: {
                      address: '10.0.0.10',
                      address_description: 'Production Database',
                      filters: [{ ports: ['5432'], protocol: 'tcp' }],
                      id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
                      name: 'Prod DB',
                      site_id: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
                      type: 'ip',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Resource Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show Resource',
      tags: ['Resources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resources/:id',
    describeRoute({
      operationId: 'PortalAPI.ResourceController.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                device_pool: {
                  summary: 'Device pool',
                  value: {
                    data: {
                      address: null,
                      address_description: null,
                      device_membership_criteria: {
                        device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } },
                      },
                      filters: [],
                      id: '5f0d3c1a-8e2b-4b7d-9a6c-3e4f5a6b7c8d',
                      name: 'My Devices',
                      type: 'device_pool',
                    },
                  },
                },
                ip: {
                  summary: 'IP Resource',
                  value: {
                    data: {
                      address: '10.0.0.10',
                      address_description: 'Production Database',
                      filters: [{ ports: ['5432'], protocol: 'tcp' }],
                      id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
                      name: 'Prod DB',
                      site_id: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
                      type: 'ip',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Resource Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update Resource',
      tags: ['Resources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ResourceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources/:id',
    describeRoute({
      description:
        'Deletes a Resource. Deleting is not blocked when Policies still use the Resource.\n\nEvery Policy for the Resource is deleted with it, and Clients lose access to the Resource right away. Use `GET /policies?resource_id=...` first to see which Policies will be deleted. The Internet Resource cannot be deleted.\n',
      operationId: 'PortalAPI.ResourceController.delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                device_pool: {
                  summary: 'Device pool',
                  value: {
                    data: {
                      address: null,
                      address_description: null,
                      device_membership_criteria: {
                        device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } },
                      },
                      filters: [],
                      id: '5f0d3c1a-8e2b-4b7d-9a6c-3e4f5a6b7c8d',
                      name: 'My Devices',
                      type: 'device_pool',
                    },
                  },
                },
                ip: {
                  summary: 'IP Resource',
                  value: {
                    data: {
                      address: '10.0.0.10',
                      address_description: 'Production Database',
                      filters: [{ ports: ['5432'], protocol: 'tcp' }],
                      id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
                      name: 'Prod DB',
                      site_id: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
                      type: 'ip',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Resource Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete Resource',
      tags: ['Resources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:id',
    describeRoute({
      operationId: 'PortalAPI.ResourceController.update (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                device_pool: {
                  summary: 'Device pool',
                  value: {
                    data: {
                      address: null,
                      address_description: null,
                      device_membership_criteria: {
                        device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } },
                      },
                      filters: [],
                      id: '5f0d3c1a-8e2b-4b7d-9a6c-3e4f5a6b7c8d',
                      name: 'My Devices',
                      type: 'device_pool',
                    },
                  },
                },
                ip: {
                  summary: 'IP Resource',
                  value: {
                    data: {
                      address: '10.0.0.10',
                      address_description: 'Production Database',
                      filters: [{ ports: ['5432'], protocol: 'tcp' }],
                      id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
                      name: 'Prod DB',
                      site_id: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
                      type: 'ip',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResourceResponseSchema)),
            },
          },
          description: 'Resource Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update Resource',
      tags: ['Resources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ResourceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:resource_id/pool_members',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated. Read `device_membership_criteria` on the Resource instead, which\nalso describes the pools that pick their members by a rule.\n\nLists the Clients a `device_pool` Resource names as its members.\n\nReturns 400 for any other Resource type, and for a device pool whose members are\npicked by a rule rather than named.\n',
      operationId: 'PortalAPI.PoolMemberController.index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PoolMemberListResponseSchema)),
            },
          },
          description: 'Pool Member Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Pool Members',
      tags: ['Pool Members'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resources/:resource_id/pool_members',
    describeRoute({
      deprecated: true,
      description:
        "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nReplaces the Resource's entire membership list with the given Clients.\n\nAny Client not named in the request is removed from the pool. To add or\nremove individual Clients without disturbing the rest, use `PATCH`.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
      operationId: 'PortalAPI.PoolMemberController.update_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PoolMemberResponseSchema)),
            },
          },
          description: 'Pool Member Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Replace Pool Members',
      tags: ['Pool Members'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PoolMemberPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:resource_id/pool_members',
    describeRoute({
      deprecated: true,
      description:
        "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nAdds and/or removes individual Clients, leaving every other member of the\npool untouched.\n\nBoth operations are idempotent: adding a Client already in the pool and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso a Client named in both ends up in the pool.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
      operationId: 'PortalAPI.PoolMemberController.update_patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PoolMemberResponseSchema)),
            },
          },
          description: 'Pool Member Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Add or Remove Pool Members',
      tags: ['Pool Members'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PoolMemberPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
