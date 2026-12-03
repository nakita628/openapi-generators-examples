import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator(
      'json',
      z
        .object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        })
        .meta({ description: 'Delete a user' }),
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
                z.intersection(
                  z.intersection(
                    z
                      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                      .meta({
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      }),
                    z
                      .object({
                        message: z.string().meta({ examples: ['User will be created or updated'] }),
                      })
                      .meta({ description: 'The message specifies what is done' }),
                  ),
                  z
                    .object({
                      rejected: z
                        .record(z.string(), z.string())
                        .meta({
                          description:
                            'If validation fails, specifies property name and error description',
                          examples: [{ created_at: 'Expected a date but found a boolean.' }],
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Specifies if any warnings occurred when validating the properties',
                    }),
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
      summary: 'Create or update user',
      tags: ['Users'],
    }),
    validator(
      'json',
      z
        .object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
          properties: z
            .record(
              z.string(),
              z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
            )
            .meta({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Update properties of a user' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
