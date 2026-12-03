import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z.object({
                    data: z.array(
                      z
                        .object({
                          group: z
                            .object({ id: z.string(), name: z.string() })
                            .meta({ description: 'Event group details' })
                            .exactOptional(),
                          id: z.string(),
                          name: z.string(),
                        })
                        .meta({ description: 'Event details' }),
                    ),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                      .meta({
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      }),
                    z
                      .object({ message: z.string() })
                      .meta({ description: 'The message specifies what is done' }),
                  ),
                  z
                    .object({
                      errors: z
                        .object({
                          fields: z
                            .record(z.string(), z.string())
                            .meta({ description: 'All input fields that seemed incorrect' })
                            .exactOptional(),
                          parameters: z
                            .object({
                              header: z.record(z.string(), z.string()).exactOptional(),
                              path: z.record(z.string(), z.string()).exactOptional(),
                              query: z.record(z.string(), z.string()).exactOptional(),
                            })
                            .meta({
                              description:
                                'All query-, header- and path- parameters that seemed incorrect',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Map that sums up all received values that seemed incorrect',
                        }),
                    })
                    .meta({ description: 'Specify the fields and/ or parameters that had errors' }),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                      .meta({
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      }),
                    z
                      .object({ message: z.string() })
                      .meta({ description: 'The message specifies what is done' }),
                  ),
                  z
                    .object({
                      errors: z
                        .object({
                          fields: z
                            .record(z.string(), z.string())
                            .meta({ description: 'All input fields that seemed incorrect' })
                            .exactOptional(),
                          parameters: z
                            .object({
                              header: z.record(z.string(), z.string()).exactOptional(),
                              path: z.record(z.string(), z.string()).exactOptional(),
                              query: z.record(z.string(), z.string()).exactOptional(),
                            })
                            .meta({
                              description:
                                'All query-, header- and path- parameters that seemed incorrect',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Map that sums up all received values that seemed incorrect',
                        }),
                    })
                    .meta({ description: 'Specify the fields and/ or parameters that had errors' }),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
                z.intersection(
                  z
                    .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                    .meta({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }),
                  z
                    .object({ message: z.string() })
                    .meta({ description: 'The message specifies what is done' }),
                ),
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
      z
        .object({
          identification: z
            .looseObject({
              account: z
                .looseObject({
                  accountId: z
                    .string()
                    .meta({ description: 'Unique identifier for the account in your database' })
                    .exactOptional(),
                  domain: z
                    .string()
                    .meta({
                      description: 'The domain associated with the account (e.g. acme-inc.com)',
                    })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({
                  description: 'Account identification requires an accountId, domain or both',
                })
                .exactOptional(),
              user: z
                .looseObject({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'Unique identifier for the user in your database' })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({ description: 'User identification requires a userId, email or both' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Event identification requires a user, account or both' }),
          metadata: z
            .record(z.string(), z.xor([z.string(), z.boolean(), z.number()]))
            .meta({
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
          name: z.string(),
          triggeredAt: z
            .string()
            .meta({ description: 'If left blank this defaults to the current datetime' })
            .exactOptional(),
        })
        .meta({ description: 'Event for a user or an account' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
