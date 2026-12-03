import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MacAddressSchema, MacAddressRequestSchema, ProblemResponseSchema } from '../components'

export const macsHandler = new Hono()
  .get(
    '/macs',
    describeRoute({
      description: 'List all mac addresses managed by the authorized customer.',
      operationId: 'macs_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MacAddressSchema).array()) } },
          description: 'List of: MAC-Address',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['macs'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'network_service_config?': 'string',
        'address?': 'string',
        'assigned_at?': 'string',
        'valid_not_before?': 'string',
        'valid_not_after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/macs',
    describeRoute({
      description: 'Register a mac address.',
      operationId: 'macs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MacAddressSchema) } },
          description: 'MAC-Address',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['macs'],
    }),
    validator('json', MacAddressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/macs/:id',
    describeRoute({
      description: "Get a single mac address by it's id.",
      operationId: 'macs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MacAddressSchema) } },
          description: 'MAC-Address',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['macs'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/macs/:id',
    describeRoute({
      description: 'Remove a mac address.',
      operationId: 'macs_destroy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MacAddressSchema) } },
          description: 'MAC-Address',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/unable-to-fulfill.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'UnableToFulfill',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['macs'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
