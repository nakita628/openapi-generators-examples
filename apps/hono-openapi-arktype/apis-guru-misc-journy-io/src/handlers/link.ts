import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const linkHandler = new Hono().post(
  '/link',
  describeRoute({
    description:
      '💡 You don\'t need to use this endpoint if you use our JavaScript snippet in your application.\n\nThis endpoint is used to link web activity to a user in your application. This will help you discover which channels and campaigns work best.\n\nWhen our JavaScript snippet is embedded on your website, blog or landing pages, a cookie named "__journey" will be set.\n\nThis will only work if your website and application are under the same top level domain.\n\nWebsite, blog or landing pages\n* www.my-domain.tld\n* blog.my-domain.tld\n* landing-page.my-domain.tld\n\nApplication\n* app.my-domain.tld\n\nThe cookie on my-domain.tld will also be send to your app domain.\n\nYou should call this endpoint after the user succesfully logged in (so that you know the user\'s ID). Use the value of the cookie as device ID.',
    operationId: 'link',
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
    summary: 'Link web activity to user',
    tags: ['Users'],
  }),
  validator(
    'json',
    type({
      deviceId: 'string',
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
    }).describe('Link web activity to user'),
  ),
  (c) => { throw new Error('Not implemented') },
)
