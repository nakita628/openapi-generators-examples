import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContactSchema,
  ContactRequestSchema,
  ContactRequestPartialSchema,
  ProblemResponseSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      description: 'List available contacts managed by the authorized account.',
      operationId: 'contacts_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ContactSchema)) } },
          description: 'List of: Contact',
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
      tags: ['contacts'],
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
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      description: "Get a contact by it's id",
      operationId: 'contacts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:id',
    describeRoute({
      description: 'Update a contact',
      operationId: 'contacts_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', ContactRequestSchema),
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
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    describeRoute({
      description: 'Update parts of a contact',
      operationId: 'contacts_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('json', ContactRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
