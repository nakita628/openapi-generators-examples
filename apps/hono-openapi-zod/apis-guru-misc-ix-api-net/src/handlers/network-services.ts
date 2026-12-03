import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestSchema,
  NetworkServiceRequestPartialSchema,
  ProblemResponseSchema,
} from '../components'

export const networkServicesHandler = new Hono()
  .get(
    '/network-services',
    describeRoute({
      description: 'List available `NetworkService`s.',
      operationId: 'network_services_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NetworkServiceSchema)) } },
          description: 'List of: Polymorphic Network Services',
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
      tags: ['network-services'],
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
        type: z.enum(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']).exactOptional(),
        pop: z.string().exactOptional(),
        product_offering: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services',
    describeRoute({
      description: 'Create a new network service',
      operationId: 'network_services_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NetworkServiceSchema) } },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator('json', NetworkServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id',
    describeRoute({
      description: 'Get a specific `network-service` by id.',
      operationId: 'network_services_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkServiceSchema) } },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    describeRoute({
      description: 'Update a network service',
      operationId: 'network_services_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceSchema) } },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', NetworkServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    describeRoute({
      description:
        'Request decomissioning of the network service.\n\nThe network service will enter the state of\n`decommission_requested`. The request will\ncascade to related network service and feature\nconfigs.\n\nAn *optional request body* can be provided to request\na specific service termination date.\n\nIf no date is given in the request body, it is assumed to\nbe the earliest possible date.\n\nPossible values for `decommission_at` can be queried\nthrough the `network_service_cancellation_policy_read`\noperation.\n\nThe response will contain the dates on which the\nchanges will be effected.',
      operationId: 'network_services_destroy',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceSchema) } },
          description: 'Polymorphic Network Services',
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
                        .meta({
                          examples: ['Requested cancellation date outside of notice period.'],
                        })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/cancellation-policy-error.html',
                          'https://errors.ix-api.net/v2/unable-to-fulfill.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.object({
                    charged_until: z.iso
                      .date()
                      .meta({
                        description:
                          'The date until the service is payed for.\nTypically `≥ decommission_at`.',
                      })
                      .exactOptional(),
                    decommission_at: z.iso
                      .date()
                      .meta({
                        description:
                          'This field denotes the first possible cancellation\ndate of the service.\n\nSee the service `cancellation-policy` for details.',
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'CancellationPolicyError',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', CancellationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    describeRoute({
      description: 'Partially update a network service',
      operationId: 'network_services_partial_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceSchema) } },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', NetworkServiceRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    describeRoute({
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my service, *when will it be technically\ndecommissioned*?\nIf I cancel my service, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      operationId: 'network_service_cancellation_policy_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CancellationPolicySchema) } },
          description: 'Cancellation Policy',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('query', z.object({ decommission_at: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    describeRoute({
      description: 'Get the change request.',
      operationId: 'network_service_change_request_read',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceChangeRequestSchema) } },
          description: 'NetworkServiceChangeRequest',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    describeRoute({
      description:
        "Request a change to the network service.\n\nA participant in a network service of type\n`p2p_vc` can issue a change request, expressing a\ndesired change in the capacity.\nThe change is accepted when all sides have configured\nthe network service configs with the new bandwidth.\nThese changes can sometimes require a change of the\nproduct offering.\nThe product offering may only differ in regards to\nbandwidth.\n\nThe network service will change it's state from `production`\ninto `production_change_pending`.\n\nOnly one change request may be issued at a time.",
      operationId: 'network-service-change-request_create',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceChangeRequestSchema) } },
          description: 'NetworkServiceChangeRequest',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', NetworkServiceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    describeRoute({
      description: 'Retract or reject a change to the network service.',
      operationId: 'network_service_change_request_destroy',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(NetworkServiceChangeRequestSchema) } },
          description: 'NetworkServiceChangeRequest',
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
      tags: ['network-services'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
