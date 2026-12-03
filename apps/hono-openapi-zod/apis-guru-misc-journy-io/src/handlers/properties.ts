import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const propertiesHandler = new Hono()
  .get(
    '/properties/accounts',
    describeRoute({
      description: 'Endpoint to list account properties.',
      operationId: 'getAccountProperties',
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
                            .meta({ description: 'Property group details' })
                            .exactOptional(),
                          isComputed: z.boolean(),
                          label: z.string(),
                          name: z.string(),
                        })
                        .meta({ description: 'Properties details' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Account Properties',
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
      summary: 'Get account properties',
      tags: ['Properties'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/properties/users',
    describeRoute({
      description: 'Endpoint to list user properties.',
      operationId: 'getUserProperties',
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
                            .meta({ description: 'Property group details' })
                            .exactOptional(),
                          isComputed: z.boolean(),
                          label: z.string(),
                          name: z.string(),
                        })
                        .meta({ description: 'Properties details' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'User Properties',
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
      summary: 'Get user properties',
      tags: ['Properties'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
