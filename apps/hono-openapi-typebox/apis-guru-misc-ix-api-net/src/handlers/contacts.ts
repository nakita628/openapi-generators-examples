import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContactSchema,
  ContactRequestSchema,
  ContactRequestPartialSchema,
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

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      description: 'List available contacts managed by the authorized account.',
      operationId: 'contacts_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ContactSchema))) },
          },
          description: 'List of: Contact',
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
      tags: ['contacts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
          managing_account: Type.Optional(Type.String()),
          consuming_account: Type.Optional(Type.String()),
          external_ref: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      description: 'Create a new contact.',
      operationId: 'contacts_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('json', toStandardSchemaV1(ContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      description: "Get a contact by it's id",
      operationId: 'contacts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:id',
    describeRoute({
      description: 'Update a contact',
      operationId: 'contacts_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    validator('json', toStandardSchemaV1(ContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:id',
    describeRoute({
      description:
        'Remove a contact.\n\nPlease note, that a contact can only be removed if\nit is not longer in use in a network service or config\nthrough a role assignment.',
      operationId: 'contacts_destroy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: 'Contact',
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
                        Type.Any({ examples: ['Unable to fulfill your request.'] }),
                      ),
                      type: Type.Optional(
                        Type.Literal('https://errors.ix-api.net/v2/unable-to-fulfill.html'),
                      ),
                    }),
                    Type.Any(),
                  ]),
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
      tags: ['contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    describeRoute({
      description: 'Update parts of a contact',
      operationId: 'contacts_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactSchema)) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ description: '' }) }))),
    validator('json', toStandardSchemaV1(ContactRequestPartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
