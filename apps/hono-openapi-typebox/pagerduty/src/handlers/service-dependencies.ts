import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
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
                toStandardSchemaV1(
                  Type.Object({
                    relationships: Type.Optional(
                      Type.Array(
                        Type.Object({
                          supporting_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that supports the technical service.',
                              },
                            ),
                          ),
                          dependent_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that is dependent on the technical service.',
                              },
                            ),
                          ),
                          id: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                        }),
                        { description: "List of all the technical service's dependencies" },
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          relationships: Type.Optional(
            Type.Array(
              Type.Object({
                supporting_service: Type.Optional(
                  Type.Object(
                    { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
                    {
                      description:
                        'The reference to the service that supports the dependent service.',
                    },
                  ),
                ),
                dependent_service: Type.Optional(
                  Type.Object(
                    { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
                    {
                      description:
                        'The reference to the service that is dependent on the supporting service.',
                    },
                  ),
                ),
              }),
              { description: 'List of all service dependencies to be created.' },
            ),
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
                toStandardSchemaV1(
                  Type.Object({
                    relationships: Type.Optional(
                      Type.Array(
                        Type.Object({
                          supporting_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that supports the Business Service.',
                              },
                            ),
                          ),
                          dependent_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that is dependent on the Business Service.',
                              },
                            ),
                          ),
                          id: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                        }),
                        { description: "List of all the Business Service's dependencies." },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    relationships: Type.Optional(
                      Type.Array(
                        Type.Object({
                          supporting_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that supports the technical service.',
                              },
                            ),
                          ),
                          dependent_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that is dependent on the technical service.',
                              },
                            ),
                          ),
                          id: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                        }),
                        { description: "List of all the technical service's dependencies" },
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          relationships: Type.Optional(
            Type.Array(
              Type.Object({
                supporting_service: Type.Optional(
                  Type.Object(
                    { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
                    {
                      description:
                        'The reference to the service that supports the dependent service.',
                    },
                  ),
                ),
                dependent_service: Type.Optional(
                  Type.Object(
                    { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
                    {
                      description:
                        'The reference to the service that is dependent on the supporting service.',
                    },
                  ),
                ),
              }),
              { description: 'List of all service dependencies to be deleted.' },
            ),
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
                toStandardSchemaV1(
                  Type.Object({
                    relationships: Type.Optional(
                      Type.Array(
                        Type.Object({
                          supporting_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that supports the technical service.',
                              },
                            ),
                          ),
                          dependent_service: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'The reference to the service that is dependent on the technical service.',
                              },
                            ),
                          ),
                          id: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                        }),
                        { description: "List of all the technical service's dependencies" },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
