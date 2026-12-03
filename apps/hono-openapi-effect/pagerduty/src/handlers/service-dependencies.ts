import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    relationships: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          supporting_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that supports the technical service.',
                            }),
                          ),
                          dependent_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that is dependent on the technical service.',
                            }),
                          ),
                          id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                        }),
                      ).annotate({
                        description: "List of all the technical service's dependencies",
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the dependent service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the supporting service.',
                  }),
                ),
              }),
            ).annotate({ description: 'List of all service dependencies to be created.' }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    relationships: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          supporting_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that supports the Business Service.',
                            }),
                          ),
                          dependent_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that is dependent on the Business Service.',
                            }),
                          ),
                          id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                        }),
                      ).annotate({
                        description: "List of all the Business Service's dependencies.",
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    relationships: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          supporting_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that supports the technical service.',
                            }),
                          ),
                          dependent_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that is dependent on the technical service.',
                            }),
                          ),
                          id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                        }),
                      ).annotate({
                        description: "List of all the technical service's dependencies",
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the dependent service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the supporting service.',
                  }),
                ),
              }),
            ).annotate({ description: 'List of all service dependencies to be deleted.' }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    relationships: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          supporting_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that supports the technical service.',
                            }),
                          ),
                          dependent_service: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description:
                                'The reference to the service that is dependent on the technical service.',
                            }),
                          ),
                          id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                        }),
                      ).annotate({
                        description: "List of all the technical service's dependencies",
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
