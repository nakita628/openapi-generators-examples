import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({
                      data: Schema.Array(
                        Schema.Struct({
                          group: Schema.optionalKey(
                            Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                              description: 'Event group details',
                            }),
                          ),
                          id: Schema.String,
                          name: Schema.String,
                        }).annotate({ description: 'Event details' }),
                      ),
                    }).fields,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      ...Schema.Struct({
                        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                      }).annotate({
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      }).fields,
                      ...Schema.Struct({ message: Schema.String }).annotate({
                        description: 'The message specifies what is done',
                      }).fields,
                    }).fields,
                    ...Schema.Struct({
                      errors: Schema.Struct({
                        fields: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.String).annotate({
                            description: 'All input fields that seemed incorrect',
                          }),
                        ),
                        parameters: Schema.optionalKey(
                          Schema.Struct({
                            header: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                            path: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                            query: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                          }).annotate({
                            description:
                              'All query-, header- and path- parameters that seemed incorrect',
                          }),
                        ),
                      }).annotate({
                        description: 'Map that sums up all received values that seemed incorrect',
                      }),
                    }).annotate({
                      description: 'Specify the fields and/ or parameters that had errors',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      ...Schema.Struct({
                        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                      }).annotate({
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      }).fields,
                      ...Schema.Struct({ message: Schema.String }).annotate({
                        description: 'The message specifies what is done',
                      }).fields,
                    }).fields,
                    ...Schema.Struct({
                      errors: Schema.Struct({
                        fields: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.String).annotate({
                            description: 'All input fields that seemed incorrect',
                          }),
                        ),
                        parameters: Schema.optionalKey(
                          Schema.Struct({
                            header: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                            path: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                            query: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                          }).annotate({
                            description:
                              'All query-, header- and path- parameters that seemed incorrect',
                          }),
                        ),
                      }).annotate({
                        description: 'Map that sums up all received values that seemed incorrect',
                      }),
                    }).annotate({
                      description: 'Specify the fields and/ or parameters that had errors',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({ message: Schema.String }).annotate({
                      description: 'The message specifies what is done',
                    }).fields,
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identification: Schema.StructWithRest(
            Schema.Struct({
              account: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    accountId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier for the account in your database',
                      }),
                    ),
                    domain: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The domain associated with the account (e.g. acme-inc.com)',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
                  .annotate({
                    description: 'Account identification requires an accountId, domain or both',
                  }),
              ),
              user: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({ description: 'Email address of the user' }),
                    ),
                    userId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier for the user in your database',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
                  .annotate({
                    description: 'User identification requires a userId, email or both',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
            .annotate({ description: 'Event identification requires a user, account or both' }),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Boolean, Schema.Number]),
            ).annotate({
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            }),
          ),
          name: Schema.String,
          triggeredAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If left blank this defaults to the current datetime',
            }),
          ),
        }).annotate({ description: 'Event for a user or an account' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
