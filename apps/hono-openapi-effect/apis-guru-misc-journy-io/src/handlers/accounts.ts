import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    describeRoute({
      description: 'Endpoint used to delete an account.',
      operationId: 'deleteAccount',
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
      summary: 'Delete account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identification: Schema.StructWithRest(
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
        }).annotate({ description: 'Delete an account' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    describeRoute({
      description: 'Endpoint used to create or update an account.',
      operationId: 'upsertAccount',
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
                        jsonSchemaExamples: ['Account will be created or updated'],
                      }),
                    }).annotate({ description: 'The message specifies what is done' }).fields,
                    ...Schema.Struct({
                      rejected: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.String).annotate({
                          description:
                            'If validation fails, specifies the property name and error message',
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
          description: 'Account will be created',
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
      summary: 'Create or update account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identification: Schema.StructWithRest(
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
        }).annotate({ description: 'Update properties and/or members of an account' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    describeRoute({
      description: 'You can add up to 100 users to an account.',
      operationId: 'addUserToAccount',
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
      summary: 'Add users to an account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.StructWithRest(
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
          users: Schema.Array(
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
            }),
          ),
        }).annotate({ description: 'The identification for user and account' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    describeRoute({
      description:
        'You can remove up to 100 users from an account.\n\nWhen removing a user, the user will still be stored in journy.io, but marked as "removed".\n',
      operationId: 'removeUserFromAccount',
      responses: {
        '204': {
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
          description: 'No content',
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
      summary: 'Remove user from account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.StructWithRest(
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
          users: Schema.Array(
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
            }),
          ),
        }).annotate({ description: 'The identification for user and account' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
