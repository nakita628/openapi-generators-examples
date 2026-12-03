import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    describeRoute({ operationId: 'get_domain' }),
    validator('param', type({ domain: 'string' })),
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
                type(
                  type(
                    Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0,
                  ).and(Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ domain: 'string' })),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type({
                  'type?': type("'allow' | 'deny'").describe('String specifying domain type'),
                }),
              ).and(
                type({
                  'kind?': type("'exact' | 'regex'").describe('String specifying domain kind'),
                }),
              ),
            ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
          ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
        ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
    validator('param', type({ domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    describeRoute({ operationId: 'get_type_kind_domains' }),
    validator('param', type({ kind: "'exact' | 'regex'" })),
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
                type(
                  type(
                    type({
                      'domains?': type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type({
                                        'domain?':
                                          Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                                      }),
                                    ).and(
                                      type({
                                        'unicode?': type('string').describe(
                                          'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                                        ),
                                      }),
                                    ),
                                  ).and(
                                    Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
                                  ),
                                ).and(
                                  Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                                ),
                              ).and(
                                Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
                              ),
                            ).and(
                              Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
                            ),
                          ).and(
                            Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
                          ),
                        ).and(
                          type({
                            'id?': type('number.integer').describe('Database ID'),
                            'date_added?': type('number.integer').describe(
                              'Unix timestamp of domain addition',
                            ),
                            'date_modified?': type('number.integer').describe(
                              'Unix timestamp of last domain modification',
                            ),
                          }),
                        ),
                      )
                        .array()
                        .describe('Array of domains'),
                    }),
                  ).and(
                    type({
                      'processed?': type(
                        type({
                          'success?': type(
                            type({
                              'item?': type('string').describe(
                                'Domain that was added to the database',
                              ),
                            }),
                          )
                            .array()
                            .describe(
                              'Array of domains that were successfully added to the database.\n',
                            ),
                          'errors?': type(
                            type({
                              'item?': type('string').describe(
                                'Domain that could not be added to the database',
                              ),
                              'error?': type('string').describe('Error message'),
                            }),
                          )
                            .array()
                            .describe('Array of errors that occurred during processing.\n'),
                        }),
                      )
                        .or('null')
                        .describe(
                          'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
                        ),
                    }),
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ kind: "'exact' | 'regex'" })),
    validator(
      'json',
      type(
        type(
          type(
            type({
              'domain?': type(type('string').describe('Domain')).or(
                type('string[]').describe('array of domains'),
              ),
            }),
          ).and(
            type({
              'comment?': type('string | null').describe(
                'User-provided free-text comment for this domain',
              ),
            }),
          ),
        ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
      ).and(type({ 'enabled?': type('boolean').describe('Status of domain') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    describeRoute({ operationId: 'get_type_domains' }),
    validator('param', type({ type: "'allow' | 'deny'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', describeRoute({ operationId: 'get_domains' }), (c) => { throw new Error('Not implemented') })
