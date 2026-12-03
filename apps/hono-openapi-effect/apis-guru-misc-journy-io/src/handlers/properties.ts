import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
                              description: 'Property group details',
                            }),
                          ),
                          isComputed: Schema.Boolean,
                          label: Schema.String,
                          name: Schema.String,
                        }).annotate({ description: 'Properties details' }),
                      ),
                    }).fields,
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
                              description: 'Property group details',
                            }),
                          ),
                          isComputed: Schema.Boolean,
                          label: Schema.String,
                          name: Schema.String,
                        }).annotate({ description: 'Properties details' }),
                      ),
                    }).fields,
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
      summary: 'Get user properties',
      tags: ['Properties'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
