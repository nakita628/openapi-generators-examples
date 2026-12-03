import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  describeRoute({
    description: 'Endpoint used to get a snippet for a website.',
    operationId: 'getTrackingSnippet',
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
                type({ data: type({ domain: 'string', snippet: 'string' }).describe('A snippet') }),
              ),
            ),
          },
        },
        description: 'Snippet',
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
      '404': {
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
        description: 'Not found',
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
    summary: 'Get snippet for a website',
    tags: ['Websites'],
  }),
  validator('query', type({ domain: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
