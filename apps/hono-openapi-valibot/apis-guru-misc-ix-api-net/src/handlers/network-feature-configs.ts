import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(NetworkFeatureConfigSchema)) },
          },
          description: 'List of: Polymorphic Network Feature Config',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          state: v.string(),
          state__is_not: v.string(),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          type: v.literal('route_server'),
          service_config: v.string(),
          network_feature: v.string(),
        }),
      ),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Unable to fulfill your request.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/unable-to-fulfill.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'UnableToFulfill',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [400] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/validation-error.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [403] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: v.literal('https://errors.ix-api.net/v2/permission-denied.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [404] })),
                      title: v.pipe(v.any(), v.metadata({ examples: ['Not found.'] })),
                      type: v.literal('https://errors.ix-api.net/v2/not-found.html'),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['network-feature-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', NetworkFeatureConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
