import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.object({
                    data: v.array(
                      v.pipe(
                        v.object({
                          group: v.optional(
                            v.pipe(
                              v.object({ id: v.string(), name: v.string() }),
                              v.description('Event group details'),
                            ),
                          ),
                          id: v.string(),
                          name: v.string(),
                        }),
                        v.description('Event details'),
                      ),
                    ),
                  }),
                ]),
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
      summary: 'Track event',
      tags: ['Events'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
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
                            v.description(
                              'The domain associated with the account (e.g. acme-inc.com)',
                            ),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('Account identification requires an accountId, domain or both'),
                  ),
                  user: v.pipe(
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
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Event identification requires a user, account or both'),
          ),
          metadata: v.optional(
            v.pipe(
              v.record(v.string(), v.union([v.string(), v.boolean(), v.number()])),
              v.description(
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
          name: v.string(),
          triggeredAt: v.optional(
            v.pipe(
              v.string(),
              v.description('If left blank this defaults to the current datetime'),
            ),
          ),
        }),
        v.description('Event for a user or an account'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
