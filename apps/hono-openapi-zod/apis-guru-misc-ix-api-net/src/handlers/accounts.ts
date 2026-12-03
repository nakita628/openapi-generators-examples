import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountSchema,
  AccountRequestSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
  ProblemResponseSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description:
        'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
      operationId: 'accounts_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AccountSchema)) } },
          description: 'List of: Account',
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
      tags: ['accounts'],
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
        billable: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        external_ref: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      description: 'Create a new account.',
      operationId: 'accounts_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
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
      tags: ['accounts'],
    }),
    validator('json', AccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Get a single account.',
      operationId: 'accounts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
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
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id',
    describeRoute({
      description: 'Update the entire account.',
      operationId: 'accounts_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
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
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', AccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    describeRoute({
      description:
        'Accounts can be deleted, when all services and configs\nare decommissioned or the account is not longer referenced\ne.g. as a `managing_account` or `billing_account`.\n\nDeleting an account will cascade to `contacts` and\n`role-assignments`.\n\nThe request will immediately fail, if the above preconditions\nare not met.',
      operationId: 'accounts_destroy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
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
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id',
    describeRoute({
      description: 'Update parts of an account.',
      operationId: 'accounts_partial_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Account',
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
      tags: ['accounts'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    validator('json', AccountUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
