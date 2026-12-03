import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MacAddressSchema, MacAddressRequestSchema, ProblemResponseSchema } from '../components'

export const macsHandler = new Hono()
  .get(
    '/macs',
    describeRoute({
      description: 'List all mac addresses managed by the authorized customer.',
      operationId: 'macs_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MacAddressSchema)) } },
          description: 'List of: MAC-Address',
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
      tags: ['macs'],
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
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          network_service_config: v.string(),
          address: v.string(),
          assigned_at: v.string(),
          valid_not_before: v.string(),
          valid_not_after: v.string(),
        }),
      ),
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
      tags: ['macs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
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
      tags: ['macs'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
