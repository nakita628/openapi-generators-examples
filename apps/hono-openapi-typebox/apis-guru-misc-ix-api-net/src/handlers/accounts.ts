import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountRequestSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
  ProblemResponseSchema,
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

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description:
        'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
      operationId: 'accounts_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AccountSchema))) },
          },
          description: 'List of: Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [400] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
          state: Type.Optional(Type.String()),
          state__is_not: Type.Optional(Type.String()),
          managing_account: Type.Optional(Type.String()),
          billable: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          external_ref: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [400] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['accounts'],
    }),
    validator('json', toStandardSchemaV1(AccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Get a single account.',
      operationId: 'accounts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [404] })),
                      title: Type.Optional(Type.Any({ examples: ['Not found.'] })),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id',
    describeRoute({
      description: 'Update the entire account.',
      operationId: 'accounts_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [400] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [404] })),
                      title: Type.Optional(Type.Any({ examples: ['Not found.'] })),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    validator('json', toStandardSchemaV1(AccountUpdateSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [404] })),
                      title: Type.Optional(Type.Any({ examples: ['Not found.'] })),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id',
    describeRoute({
      description: 'Update parts of an account.',
      operationId: 'accounts_partial_update',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [400] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Some fields did not validate.'] }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [401] })),
                      title: Type.Optional(
                        Type.Any({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('https://errors.ix-api.net/v2/authentication-error.html'),
                          Type.Literal('https://errors.ix-api.net/v2/signature-expired.html'),
                        ]),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [403] })),
                      title: Type.Optional(
                        Type.Any({
                          examples: ['You do not have permission to perform this action.'],
                        }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ProblemResponseSchema,
                    Type.Object({
                      status: Type.Optional(Type.Any({ examples: [404] })),
                      title: Type.Optional(Type.Any({ examples: ['Not found.'] })),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    validator('json', toStandardSchemaV1(AccountUpdatePartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
