import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description: 'Endpoint to list events.',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
                    'The basic response containing the unique ID of the request and the response status',
                  ),
                ).and(
                  type({
                    data: type(
                      type({
                        'group?': type({ id: 'string', name: 'string' }).describe(
                          'Event group details',
                        ),
                        id: 'string',
                        name: 'string',
                      }).describe('Event details'),
                    ).array(),
                  }),
                ),
              ),
            },
          },
          description: 'Events',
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
      summary: 'Get events',
      tags: ['Events'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    describeRoute({
      deprecated: true,
      description:
        'Endpoint used to track an event for a user or an account.\n\nThis endpoint is moved to [Track](#operation/trackEvent).',
      operationId: 'trackJourneyEvent',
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
      summary: 'Track event',
      tags: ['Events'],
    }),
    validator(
      'json',
      type({
        identification: type({
          'account?': type({
            'accountId?': type('string').describe(
              'Unique identifier for the account in your database',
            ),
            'domain?': type('string').describe(
              'The domain associated with the account (e.g. acme-inc.com)',
            ),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('Account identification requires an accountId, domain or both'),
          'user?': type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Event identification requires a user, account or both'),
        'metadata?': type({ '[string]': 'string | boolean | number' }).describe(
          'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
        name: 'string',
        'triggeredAt?': type('string').describe(
          'If left blank this defaults to the current datetime',
        ),
      }).describe('Event for a user or an account'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
