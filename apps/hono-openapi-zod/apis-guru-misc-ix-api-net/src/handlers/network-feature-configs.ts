import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NetworkFeatureConfigSchema,
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigUpdateSchema,
  NetworkFeatureConfigUpdatePartialSchema,
  ProblemResponseSchema,
} from '../components'

export const networkFeatureConfigsHandler = new Hono()
  .get(
    '/network-feature-configs',
    describeRoute({
      description: 'Get all network feature configs.',
      operationId: 'network_feature_configs_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NetworkFeatureConfigSchema)) },
          },
          description: 'List of: Polymorphic Network Feature Config',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [400] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Some fields did not validate.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/validation-error.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        type: z.literal('route_server').exactOptional(),
        service_config: z.string().exactOptional(),
        network_feature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-feature-configs',
    describeRoute({
      description:
        'Create a configuration for a `NetworkFeature`\ndefined in the `NetworkFeature`s collection.',
      operationId: 'network_feature_configs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NetworkFeatureConfigSchema) } },
          description: 'Polymorphic Network Feature Config',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [400] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Some fields did not validate.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/validation-error.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('json', NetworkFeatureConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-feature-configs/:id',
    describeRoute({
      description: 'Get a single network feature config.',
      operationId: 'network_feature_configs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkFeatureConfigSchema) } },
          description: 'Polymorphic Network Feature Config',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [404] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Not found.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/not-found.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-feature-configs/:id',
    describeRoute({
      description: 'Update a network feature configuration',
      operationId: 'network_feature_configs_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkFeatureConfigSchema) } },
          description: 'Polymorphic Network Feature Config',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [400] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Some fields did not validate.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/validation-error.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [404] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Not found.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/not-found.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', NetworkFeatureConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-feature-configs/:id',
    describeRoute({
      description:
        'Remove a network feature config.\n\nThe network feature config will be marked as\n`decommission_requested`.\nDecommissioning a network feature config will not\ncascade to related services or service configs.',
      operationId: 'network_feature_configs_destroy',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkFeatureConfigSchema) } },
          description: 'Polymorphic Network Feature Config',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [400] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Unable to fulfill your request.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/unable-to-fulfill.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'UnableToFulfill',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [404] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Not found.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/not-found.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-feature-configs/:id',
    describeRoute({
      description: 'Update parts of a network feature configuration',
      operationId: 'network_feature_configs_partial_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkFeatureConfigSchema) } },
          description: 'Polymorphic Network Feature Config',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [400] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Some fields did not validate.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/validation-error.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [404] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Not found.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/not-found.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', NetworkFeatureConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
