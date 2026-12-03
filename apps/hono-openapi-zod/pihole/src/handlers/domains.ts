import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    describeRoute({ operationId: 'get_domain' }),
    validator('param', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:type/:kind/:domain',
    describeRoute({
      summary: 'Replace domain',
      tags: ['Domain management'],
      operationId: 'replace_domain',
      description:
        'Items may be updated by replacing them. `{type}`, `{kind}`, and `{domain}` are required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n\nYou can move existing domains to another list type/kind by `PUT`ting the domain to the new destination by specifying the optional fields `type` and `kind`.\nExample:\nUse `PUT allow/exact/abc.com` with `type="deny", kind="exact"` to change `abc.com` from exact denied to exact allowed. Make sure to always specify *both* values.\n\nWhen adding/replacing a regular expression, ensure that `{domain}` is properly URI-escaped.\n',
      responses: {
        '200': {
          description: 'Created or Updated domain',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.lazy(
                      () =>
                        Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0,
                    ),
                    z.lazy(
                      () =>
                        Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1,
                    ),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                domains: {
                  summary: 'Example domains',
                  value: {
                    domains: [
                      {
                        domain: 'allowed.com',
                        unicode: 'allowed.com',
                        type: 'allow',
                        kind: 'exact',
                        comment: null,
                        groups: [0],
                        enabled: true,
                        id: 299,
                        date_added: 1611239095,
                        date_modified: 1612163756,
                      },
                      {
                        domain: 'xn--4ca.com',
                        unicode: 'ä.com',
                        type: 'allow',
                        kind: 'regex',
                        comment: 'Some text',
                        groups: [0],
                        enabled: true,
                        id: 305,
                        date_added: 1611240635,
                        date_modified: 1611241276,
                      },
                    ],
                    took: 0.012,
                    processed: null,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                list_imprecise: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/list_imprecise',
                },
                item_missing: {
                  summary: 'Domain to be modified is missing',
                  value: {
                    error: {
                      key: 'uri_error',
                      message: 'Invalid request: Specify item in URI',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_payload: {
                  $ref: '#/paths/~1domains:batchDelete/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/duplicate',
                },
                invalid_regex: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/invalid_regex',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ domain: z.string() })),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.object({
                  type: z
                    .enum(['allow', 'deny'])
                    .meta({ description: 'String specifying domain type', examples: ['allow'] })
                    .exactOptional(),
                }),
                z.object({
                  kind: z
                    .enum(['exact', 'regex'])
                    .meta({ description: 'String specifying domain kind', examples: ['exact'] })
                    .exactOptional(),
                }),
              ),
              z.lazy(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
              ),
            ),
            z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
          ),
          z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
        ),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:type/:kind/:domain',
    describeRoute({
      summary: 'Delete domain',
      tags: ['Domain management'],
      operationId: 'delete_domain',
      description: '*Note:* There will be no content on success.\n',
      responses: {
        '204': { description: 'Item deleted' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                list_imprecise: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/list_imprecise',
                },
                item_missing: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}~1{domain}/put/responses/400/content/application~1json/examples/item_missing',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    describeRoute({ operationId: 'get_type_kind_domains' }),
    validator('param', z.object({ kind: z.enum(['exact', 'regex']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:type/:kind',
    describeRoute({
      summary: 'Add new domain',
      tags: ['Domain management'],
      operationId: 'add_domain',
      description:
        'Creates a new domain in the `domains` object. This may be either an exact domain or a regex, depending on `{kind}`.\nBoth `{type}` and `{kind}` are mandatory for this endpoint.\nThe `{domain}` itself is specified in the request body (POST JSON).\n\nOn success, a new resource is created at `/domains/{type}/{kind}/{domain}`.\n\nThe `database_error` with message `The item is already present` error indicates that the same entry (`domain`, `type`, `kind`) already exists.\n\nWhen adding a regular expression, ensure the request body is properly JSON-escaped.\n',
      responses: {
        '201': {
          description: 'Created domain',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      domains: z
                        .array(
                          z.intersection(
                            z.intersection(
                              z.intersection(
                                z.intersection(
                                  z.intersection(
                                    z.intersection(
                                      z.intersection(
                                        z.object({
                                          domain: z
                                            .lazy(
                                              () =>
                                                Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                                            )
                                            .exactOptional(),
                                        }),
                                        z.object({
                                          unicode: z
                                            .string()
                                            .meta({
                                              description:
                                                'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                                              examples: ['äbc.com'],
                                            })
                                            .exactOptional(),
                                        }),
                                      ),
                                      z.lazy(
                                        () =>
                                          Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
                                      ),
                                    ),
                                    z.lazy(
                                      () =>
                                        Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                                    ),
                                  ),
                                  z.lazy(
                                    () =>
                                      Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
                                  ),
                                ),
                                z.lazy(
                                  () =>
                                    Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
                                ),
                              ),
                              z.lazy(
                                () =>
                                  Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
                              ),
                            ),
                            z.object({
                              id: z
                                .int()
                                .meta({ description: 'Database ID', readOnly: true })
                                .exactOptional(),
                              date_added: z
                                .int()
                                .meta({
                                  description: 'Unix timestamp of domain addition',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              date_modified: z
                                .int()
                                .meta({
                                  description: 'Unix timestamp of last domain modification',
                                  readOnly: true,
                                })
                                .exactOptional(),
                            }),
                          ),
                        )
                        .meta({ description: 'Array of domains' })
                        .exactOptional(),
                    }),
                    z.object({
                      processed: z
                        .object({
                          success: z
                            .array(
                              z.object({
                                item: z
                                  .string()
                                  .meta({ description: 'Domain that was added to the database' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'Array of domains that were successfully added to the database.\n',
                            })
                            .exactOptional(),
                          errors: z
                            .array(
                              z.object({
                                item: z
                                  .string()
                                  .meta({
                                    description: 'Domain that could not be added to the database',
                                  })
                                  .exactOptional(),
                                error: z
                                  .string()
                                  .meta({ description: 'Error message' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description: 'Array of errors that occurred during processing.\n',
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
                          examples: [
                            {
                              success: [{ item: 'example.com' }, { item: 'example3.com' }],
                              errors: [
                                { item: 'example2.com', error: 'The item is already present' },
                              ],
                            },
                          ],
                        })
                        .exactOptional(),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
          headers: { Location: { $ref: '#/paths/~1lists/post/responses/201/headers/Location' } },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                list_imprecise: {
                  summary: 'List not specified precisely enough',
                  value: {
                    error: {
                      key: 'uri_error',
                      message: 'Invalid request: Specify list to modify more precisely',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_payload: {
                  $ref: '#/paths/~1domains:batchDelete/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  summary: 'Database error',
                  value: {
                    error: {
                      key: 'database_error',
                      message: 'Could not add to gravity database',
                      hint: 'The item is already present',
                    },
                    took: 0.003,
                  },
                },
                invalid_regex: {
                  summary: 'Invalid regex rejected',
                  value: {
                    error: {
                      key: 'regex_error',
                      message: 'Regex validation failed',
                      hint: "Missing ']'",
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ kind: z.enum(['exact', 'regex']) })),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              domain: z
                .xor([
                  z.string().meta({ description: 'Domain', examples: ['testdomain.com'] }),
                  z
                    .array(z.string())
                    .meta({
                      description: 'array of domains',
                      examples: [['testdomain.com', 'otherdomain.de']],
                    }),
                ])
                .exactOptional(),
            }),
            z.object({
              comment: z
                .string()
                .nullable()
                .default(null)
                .meta({
                  description: 'User-provided free-text comment for this domain',
                  examples: ['Some comment describing this domain'],
                })
                .exactOptional(),
            }),
          ),
          z.object({
            groups: z.array(z.int()).meta({ description: 'Array of group IDs' }).exactOptional(),
          }),
        ),
        z.object({
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Status of domain' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    describeRoute({ operationId: 'get_type_domains' }),
    validator('param', z.object({ type: z.enum(['allow', 'deny']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', describeRoute({ operationId: 'get_domains' }), (c) => { throw new Error('Not implemented') })
