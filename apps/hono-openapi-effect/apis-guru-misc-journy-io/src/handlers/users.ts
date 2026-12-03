import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identification: Schema.StructWithRest(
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
            .annotate({ description: 'User identification requires a userId, email or both' }),
        }).annotate({ description: 'Delete a user' }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
                    }).annotate({
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    }).fields,
                    ...Schema.Struct({
                      message: Schema.String.annotate({
                        jsonSchemaExamples: ['User will be created or updated'],
                      }),
                    }).annotate({ description: 'The message specifies what is done' }).fields,
                    ...Schema.Struct({
                      rejected: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.String).annotate({
                          description:
                            'If validation fails, specifies property name and error description',
                          jsonSchemaExamples: [
                            { created_at: 'Expected a date but found a boolean.' },
                          ],
                        }),
                      ),
                    }).annotate({
                      description:
                        'Specifies if any warnings occurred when validating the properties',
                    }).fields,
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
      summary: 'Create or update user',
      tags: ['Users'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identification: Schema.StructWithRest(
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
            .annotate({ description: 'User identification requires a userId, email or both' }),
          properties: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.NullOr(Schema.String),
                Schema.Boolean,
                Schema.Number,
                Schema.Array(Schema.String),
              ]),
            ).annotate({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            }),
          ),
        }).annotate({ description: 'Update properties of a user' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
