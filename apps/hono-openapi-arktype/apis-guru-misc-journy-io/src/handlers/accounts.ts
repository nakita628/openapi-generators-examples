import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type(
                    type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ).and(type({ message: 'string' }).describe('The message specifies what is done')),
                ).and(
                  type({
                    errors: type({
                      'fields?': type({ '[string]': 'string' }).describe(
                        'All input fields that seemed incorrect',
                      ),
                      'parameters?': type({
                        'header?': type({ '[string]': 'string' }),
                        'path?': type({ '[string]': 'string' }),
                        'query?': type({ '[string]': 'string' }),
                      }).describe('All query-, header- and path- parameters that seemed incorrect'),
                    }).describe('Map that sums up all received values that seemed incorrect'),
                  }).describe('Specify the fields and/ or parameters that had errors'),
                ),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        identification: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
      }).describe('Delete an account'),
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
                type(
                  type(
                    type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ).and(type({ message: 'string' }).describe('The message specifies what is done')),
                ).and(
                  type({
                    'rejected?': type({ '[string]': 'string' }).describe(
                      'If validation fails, specifies the property name and error message',
                    ),
                  }).describe('Specifies if any warnings occurred when validating the properties'),
                ),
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
                type(
                  type(
                    type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ).and(type({ message: 'string' }).describe('The message specifies what is done')),
                ).and(
                  type({
                    errors: type({
                      'fields?': type({ '[string]': 'string' }).describe(
                        'All input fields that seemed incorrect',
                      ),
                      'parameters?': type({
                        'header?': type({ '[string]': 'string' }),
                        'path?': type({ '[string]': 'string' }),
                        'query?': type({ '[string]': 'string' }),
                      }).describe('All query-, header- and path- parameters that seemed incorrect'),
                    }).describe('Map that sums up all received values that seemed incorrect'),
                  }).describe('Specify the fields and/ or parameters that had errors'),
                ),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        identification: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties and/or members of an account'),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type(
                    type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ).and(type({ message: 'string' }).describe('The message specifies what is done')),
                ).and(
                  type({
                    errors: type({
                      'fields?': type({ '[string]': 'string' }).describe(
                        'All input fields that seemed incorrect',
                      ),
                      'parameters?': type({
                        'header?': type({ '[string]': 'string' }),
                        'path?': type({ '[string]': 'string' }),
                        'query?': type({ '[string]': 'string' }),
                      }).describe('All query-, header- and path- parameters that seemed incorrect'),
                    }).describe('Map that sums up all received values that seemed incorrect'),
                  }).describe('Specify the fields and/ or parameters that had errors'),
                ),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        account: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        users: type(
          type({
            identification: type({
              'email?': type('string.email').describe('Email address of the user'),
              'userId?': type('string').describe('Unique identifier for the user in your database'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe('User identification requires a userId, email or both'),
          }),
        ).array(),
      }).describe('The identification for user and account'),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type(
                    type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ).and(type({ message: 'string' }).describe('The message specifies what is done')),
                ).and(
                  type({
                    errors: type({
                      'fields?': type({ '[string]': 'string' }).describe(
                        'All input fields that seemed incorrect',
                      ),
                      'parameters?': type({
                        'header?': type({ '[string]': 'string' }),
                        'path?': type({ '[string]': 'string' }),
                        'query?': type({ '[string]': 'string' }),
                      }).describe('All query-, header- and path- parameters that seemed incorrect'),
                    }).describe('Map that sums up all received values that seemed incorrect'),
                  }).describe('Specify the fields and/ or parameters that had errors'),
                ),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        account: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        users: type(
          type({
            identification: type({
              'email?': type('string.email').describe('Email address of the user'),
              'userId?': type('string').describe('Unique identifier for the user in your database'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe('User identification requires a userId, email or both'),
          }),
        ).array(),
      }).describe('The identification for user and account'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
