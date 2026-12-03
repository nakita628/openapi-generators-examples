import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .delete(
    '/users',
    describeRoute({
      description: 'Endpoint to delete a user.',
      operationId: 'deleteUser',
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
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      }).describe('Delete a user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/upsert',
    describeRoute({
      description: 'Endpoint to create or update a user.',
      operationId: 'upsertUser',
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
                      'If validation fails, specifies property name and error description',
                    ),
                  }).describe('Specifies if any warnings occurred when validating the properties'),
                ),
              ),
            },
          },
          description: 'User will be created',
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
      summary: 'Create or update user',
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties of a user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
