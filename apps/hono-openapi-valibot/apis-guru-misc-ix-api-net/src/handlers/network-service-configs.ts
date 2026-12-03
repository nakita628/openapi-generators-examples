import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceConfigSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigUpdateSchema,
  NetworkServiceConfigUpdatePartialSchema,
  ProblemResponseSchema,
} from '../components'

export const networkServiceConfigsHandler = new Hono()
  .get(
    '/network-service-configs',
    describeRoute({
      description: 'Get all `network-service-config`s.',
      operationId: 'network_service_configs_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(NetworkServiceConfigSchema)) },
          },
          description: 'List of: Polymorphic Network Service Config',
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
      tags: ['network-service-configs'],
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
          type: v.picklist(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']),
          inner_vlan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          outer_vlan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          capacity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          network_service: v.string(),
          connection: v.string(),
          product_offering: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-service-configs',
    describeRoute({
      description: 'Create a `network-service-config`.',
      operationId: 'network_service_configs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NetworkServiceConfigSchema) } },
          description: 'Polymorphic Network Service Config',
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
      tags: ['network-service-configs'],
    }),
    validator('json', NetworkServiceConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id',
    describeRoute({
      description: 'Get a `network-service-config`',
      operationId: 'network_service_configs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkServiceConfigSchema) } },
          description: 'Polymorphic Network Service Config',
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
      tags: ['network-service-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-service-configs/:id',
    describeRoute({
      description: 'Update an exisiting `network-service-config`',
      operationId: 'network_service_configs_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceConfigSchema) } },
          description: 'Polymorphic Network Service Config',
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
      tags: ['network-service-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', NetworkServiceConfigUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-service-configs/:id',
    describeRoute({
      description:
        'Request decommissioning the network service configuration.\n\nThe network service config will assume the state\n`decommission_requested`.\nThis will cascade to related resources like\n`network-feature-configs`.',
      operationId: 'network_service_configs_destroy',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceConfigSchema) } },
          description: 'Polymorphic Network Service Config',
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
                        v.metadata({
                          examples: ['Requested cancellation date outside of notice period.'],
                        }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/cancellation-policy-error.html',
                        'https://errors.ix-api.net/v2/unable-to-fulfill.html',
                      ]),
                    }),
                  ),
                  v.partial(
                    v.object({
                      charged_until: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description(
                          'The date until the service is payed for.\nTypically `≥ decommission_at`.',
                        ),
                      ),
                      decommission_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description(
                          'This field denotes the first possible cancellation\ndate of the service.\n\nSee the service `cancellation-policy` for details.',
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'CancellationPolicyError',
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
      tags: ['network-service-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-service-configs/:id',
    describeRoute({
      description: 'Update parts of an exisiting `network-service-config`.',
      operationId: 'network_service_configs_partial_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceConfigSchema) } },
          description: 'Polymorphic Network Service Config',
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
      tags: ['network-service-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', NetworkServiceConfigUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-service-configs/:id/cancellation-policy',
    describeRoute({
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my subscription, *when will it be technically\ndecommissioned*?\nIf I cancel my subscription, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      operationId: 'network_service_config_cancellation_policy_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CancellationPolicySchema) } },
          description: 'Cancellation Policy',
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
      tags: ['network-service-configs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ decommission_at: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
