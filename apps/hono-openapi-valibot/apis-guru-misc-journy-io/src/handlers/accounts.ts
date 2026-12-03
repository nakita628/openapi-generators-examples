import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    describeRoute({
      description: 'Endpoint used to delete an account.',
      operationId: 'deleteAccount',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Accepted',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.intersect([
                    v.pipe(
                      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                      v.description(
                        'The basic response containing the unique ID of the request and the response status',
                      ),
                    ),
                    v.pipe(
                      v.object({ message: v.string() }),
                      v.description('The message specifies what is done'),
                    ),
                  ]),
                  v.pipe(
                    v.object({
                      errors: v.pipe(
                        v.partial(
                          v.object({
                            fields: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('All input fields that seemed incorrect'),
                            ),
                            parameters: v.pipe(
                              v.partial(
                                v.object({
                                  header: v.record(v.string(), v.string()),
                                  path: v.record(v.string(), v.string()),
                                  query: v.record(v.string(), v.string()),
                                }),
                              ),
                              v.description(
                                'All query-, header- and path- parameters that seemed incorrect',
                              ),
                            ),
                          }),
                        ),
                        v.description('Map that sums up all received values that seemed incorrect'),
                      ),
                    }),
                    v.description('Specify the fields and/ or parameters that had errors'),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'The API Key provided is currently not enabled',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
        }),
        v.description('Delete an account'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    describeRoute({
      description: 'Endpoint used to create or update an account.',
      operationId: 'upsertAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Account will be created or updated'] }),
                      ),
                    }),
                    v.description('The message specifies what is done'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        rejected: v.pipe(
                          v.record(v.string(), v.string()),
                          v.description(
                            'If validation fails, specifies the property name and error message',
                          ),
                          v.metadata({
                            examples: [{ created_at: 'Expected a date but found a boolean.' }],
                          }),
                        ),
                      }),
                    ),
                    v.description(
                      'Specifies if any warnings occurred when validating the properties',
                    ),
                  ),
                ]),
              ),
            },
          },
          description: 'Account will be created',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.intersect([
                    v.pipe(
                      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                      v.description(
                        'The basic response containing the unique ID of the request and the response status',
                      ),
                    ),
                    v.pipe(
                      v.object({ message: v.string() }),
                      v.description('The message specifies what is done'),
                    ),
                  ]),
                  v.pipe(
                    v.object({
                      errors: v.pipe(
                        v.partial(
                          v.object({
                            fields: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('All input fields that seemed incorrect'),
                            ),
                            parameters: v.pipe(
                              v.partial(
                                v.object({
                                  header: v.record(v.string(), v.string()),
                                  path: v.record(v.string(), v.string()),
                                  query: v.record(v.string(), v.string()),
                                }),
                              ),
                              v.description(
                                'All query-, header- and path- parameters that seemed incorrect',
                              ),
                            ),
                          }),
                        ),
                        v.description('Map that sums up all received values that seemed incorrect'),
                      ),
                    }),
                    v.description('Specify the fields and/ or parameters that had errors'),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'The API Key provided is currently not enabled',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Create or update account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
          properties: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
              ),
              v.description(
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
        }),
        v.description('Update properties and/or members of an account'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    describeRoute({
      description: 'You can add up to 100 users to an account.',
      operationId: 'addUserToAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Object was created',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.intersect([
                    v.pipe(
                      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                      v.description(
                        'The basic response containing the unique ID of the request and the response status',
                      ),
                    ),
                    v.pipe(
                      v.object({ message: v.string() }),
                      v.description('The message specifies what is done'),
                    ),
                  ]),
                  v.pipe(
                    v.object({
                      errors: v.pipe(
                        v.partial(
                          v.object({
                            fields: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('All input fields that seemed incorrect'),
                            ),
                            parameters: v.pipe(
                              v.partial(
                                v.object({
                                  header: v.record(v.string(), v.string()),
                                  path: v.record(v.string(), v.string()),
                                  query: v.record(v.string(), v.string()),
                                }),
                              ),
                              v.description(
                                'All query-, header- and path- parameters that seemed incorrect',
                              ),
                            ),
                          }),
                        ),
                        v.description('Map that sums up all received values that seemed incorrect'),
                      ),
                    }),
                    v.description('Specify the fields and/ or parameters that had errors'),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Add users to an account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          account: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
          users: v.array(
            v.object({
              identification: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user'),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the user in your database'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('User identification requires a userId, email or both'),
              ),
            }),
          ),
        }),
        v.description('The identification for user and account'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    describeRoute({
      description:
        'You can remove up to 100 users from an account.\n\nWhen removing a user, the user will still be stored in journy.io, but marked as "removed".\n',
      operationId: 'removeUserFromAccount',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No content',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.intersect([
                    v.pipe(
                      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                      v.description(
                        'The basic response containing the unique ID of the request and the response status',
                      ),
                    ),
                    v.pipe(
                      v.object({ message: v.string() }),
                      v.description('The message specifies what is done'),
                    ),
                  ]),
                  v.pipe(
                    v.object({
                      errors: v.pipe(
                        v.partial(
                          v.object({
                            fields: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('All input fields that seemed incorrect'),
                            ),
                            parameters: v.pipe(
                              v.partial(
                                v.object({
                                  header: v.record(v.string(), v.string()),
                                  path: v.record(v.string(), v.string()),
                                  query: v.record(v.string(), v.string()),
                                }),
                              ),
                              v.description(
                                'All query-, header- and path- parameters that seemed incorrect',
                              ),
                            ),
                          }),
                        ),
                        v.description('Map that sums up all received values that seemed incorrect'),
                      ),
                    }),
                    v.description('Specify the fields and/ or parameters that had errors'),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Remove user from account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          account: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
          users: v.array(
            v.object({
              identification: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user'),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the user in your database'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('User identification requires a userId, email or both'),
              ),
            }),
          ),
        }),
        v.description('The identification for user and account'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
