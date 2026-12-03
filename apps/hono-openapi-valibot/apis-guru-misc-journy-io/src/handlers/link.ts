import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    summary: 'Link web activity to user',
    tags: ['Users'],
  }),
  validator(
    'json',
    v.pipe(
      v.object({
        deviceId: v.string(),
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
      v.description('Link web activity to user'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
