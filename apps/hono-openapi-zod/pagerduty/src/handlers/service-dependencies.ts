import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    describeRoute({
      tags: ['Service Dependencies'],
      operationId: 'createServiceDependency',
      summary: 'Associate service dependencies',
      description:
        'Create new dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nA service can have a maximum of 2,000 dependencies with a depth limit of 100. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '200': {
          description: 'An array of service relationships that were successfully associated.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  relationships: z
                    .array(
                      z.object({
                        supporting_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that supports the technical service.',
                          })
                          .exactOptional(),
                        dependent_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that is dependent on the technical service.',
                          })
                          .exactOptional(),
                        id: z.string().exactOptional(),
                        type: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: "List of all the technical service's dependencies" })
                    .exactOptional(),
                }),
              ),
              examples: {
                relationships: {
                  summary: 'Response Example',
                  value: {
                    relationships: [
                      {
                        supporting_service: { id: 'P7AD56', type: 'technical_service_reference' },
                        dependent_service: { id: 'P99DJ6', type: 'business_service_reference' },
                        id: 'DQVP7E6G0E8AC3NR',
                        type: 'service_dependency',
                      },
                      {
                        supporting_service: { id: 'DT93K1', type: 'business_service_reference' },
                        dependent_service: { id: 'RS34D9', type: 'technical_service_reference' },
                        id: 'D3PG0QVACE87RNE6',
                        type: 'service_dependency',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be created.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/business_services/:id',
    describeRoute({
      tags: ['Service Dependencies'],
      operationId: 'getBusinessServiceServiceDependencies',
      summary: 'Get Business Service dependencies',
      description:
        'Get all immediate dependencies of any Business Service.\n\nBusiness Services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      responses: {
        '200': {
          description: 'An array of service relationships.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  relationships: z
                    .array(
                      z.object({
                        supporting_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that supports the Business Service.',
                          })
                          .exactOptional(),
                        dependent_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that is dependent on the Business Service.',
                          })
                          .exactOptional(),
                        id: z.string().exactOptional(),
                        type: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: "List of all the Business Service's dependencies." })
                    .exactOptional(),
                }),
              ),
              examples: {
                relationships: {
                  summary: 'Response Example',
                  value: {
                    relationships: [
                      {
                        supporting_service: { id: 'P7AD56', type: 'technical_service_reference' },
                        dependent_service: { id: 'P99DJ6', type: 'business_service_reference' },
                        id: 'DQVP7E6G0E8AC3NR',
                        type: 'service_dependency',
                      },
                      {
                        supporting_service: { id: 'P99DJ6', type: 'business_service_reference' },
                        dependent_service: { id: 'RS34D9', type: 'business_service_reference' },
                        id: 'D3PG0QVACE87RNE6',
                        type: 'service_dependency',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_dependencies/disassociate',
    describeRoute({
      tags: ['Service Dependencies'],
      operationId: 'deleteServiceDependency',
      summary: 'Disassociate service dependencies',
      description:
        'Disassociate dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '200': {
          description: 'An array of service relationships that were successfully disassociated.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  relationships: z
                    .array(
                      z.object({
                        supporting_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that supports the technical service.',
                          })
                          .exactOptional(),
                        dependent_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that is dependent on the technical service.',
                          })
                          .exactOptional(),
                        id: z.string().exactOptional(),
                        type: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: "List of all the technical service's dependencies" })
                    .exactOptional(),
                }),
              ),
              examples: {
                relationships: {
                  summary: 'Example Response',
                  value: {
                    relationships: [
                      {
                        supporting_service: { id: 'P7AD56', type: 'technical_service_reference' },
                        dependent_service: { id: 'P99DJ6', type: 'business_service_reference' },
                        id: 'DQVP7E6G0E8AC3NR',
                        type: 'service_dependency',
                      },
                      {
                        supporting_service: { id: 'DT93K1', type: 'business_service_reference' },
                        dependent_service: { id: 'RS34D9', type: 'technical_service_reference' },
                        id: 'D3PG0QVACE87RNE6',
                        type: 'service_dependency',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be deleted.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/technical_services/:id',
    describeRoute({
      tags: ['Service Dependencies'],
      operationId: 'getTechnicalServiceServiceDependencies',
      summary: 'Get technical service dependencies',
      description:
        'Get all immediate dependencies of any technical service.\nTechnical services are also known as `services`.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      responses: {
        '200': {
          description: 'An array of service relationships.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  relationships: z
                    .array(
                      z.object({
                        supporting_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that supports the technical service.',
                          })
                          .exactOptional(),
                        dependent_service: z
                          .object({
                            id: z.string().exactOptional(),
                            type: z.string().exactOptional(),
                          })
                          .meta({
                            description:
                              'The reference to the service that is dependent on the technical service.',
                          })
                          .exactOptional(),
                        id: z.string().exactOptional(),
                        type: z.string().exactOptional(),
                      }),
                    )
                    .meta({ description: "List of all the technical service's dependencies" })
                    .exactOptional(),
                }),
              ),
              examples: {
                relationships: {
                  summary: 'Response Example',
                  value: {
                    relationships: [
                      {
                        supporting_service: { id: 'P7AD56', type: 'technical_service_reference' },
                        dependent_service: { id: 'P99DJ6', type: 'business_service_reference' },
                        id: 'DQVP7E6G0E8AC3NR',
                        type: 'service_dependency',
                      },
                      {
                        supporting_service: { id: 'R87DK4', type: 'technical_service_reference' },
                        dependent_service: { id: 'P7AD56', type: 'technical_service_reference' },
                        id: 'D3PG0QVACE87RNE6',
                        type: 'service_dependency',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
