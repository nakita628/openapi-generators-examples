import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SubscriberDataSchema,
  SubscriberSchema,
  NewSubscriberSchema,
  UpdateSubscriberSchema,
  SubscriberQueryRequestSchema,
  BounceSchema,
} from '../components'

export const subscribersHandler = new Hono()
  .get(
    '/subscribers',
    describeRoute({
      tags: ['Subscribers'],
      description: 'returns all subscribers.',
      operationId: 'getSubscribers',
      responses: {
        '200': {
          description: 'subscribers list',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        results: Schema.optionalKey(Schema.Array(SubscriberSchema)),
                        query: Schema.optionalKey(Schema.String),
                        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          per_page: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({ description: 'Number of items to return per page' }),
              Schema.Literal('all').annotate({
                description: 'Return all results without pagination',
              }),
            ]),
          ),
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(
            Schema.Literals(['name', 'status', 'created_at', 'updated_at']),
          ),
          order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          subscription_status: Schema.optionalKey(Schema.String),
          list_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscribers',
    describeRoute({
      description: 'handles creation of new subscriber',
      operationId: 'createSubscriber',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'subscriber object',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NewSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscribers',
    describeRoute({
      description: 'handles subscribers deletion',
      operationId: 'deleteSubscriberByList',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscribers/:id',
    describeRoute({
      description: 'handles the retrieval of a single subscriber by ID.',
      operationId: 'getSubscriberById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'gets a single subscriber.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/:id',
    describeRoute({
      description: 'modify subscriber data',
      operationId: 'updateSubscriberById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'returns updated subscriber.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(SubscriberSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscribers/:id',
    describeRoute({
      description: 'handles subscriber deletion based on id',
      operationId: 'deleteSubscriberById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/lists',
    describeRoute({
      description: 'handles bulk addition or removal of subscribers',
      operationId: 'manageSubscriberLists',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/lists/:id',
    describeRoute({
      description: 'handles bulk addition or removal of subscribers for a specified list id',
      operationId: 'manageSubscriberListById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/blocklist',
    describeRoute({
      description: 'handles blocklisting of subscriber list',
      operationId: 'manageBlocklistBySubscriberList',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/:id/blocklist',
    describeRoute({
      description: 'handles the blocklisting of one or more subscribers.',
      operationId: 'manageBlocklistSubscribersById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscribers/:id/export',
    describeRoute({
      description: "retrieves a subscriber's profile",
      operationId: 'exportSubscriberDataByID',
      tags: ['Subscribers'],
      responses: {
        '200': {
          headers: {
            'Cache-Control': { schema: { type: 'string' } },
            'Content-Disposition': {
              schema: { type: 'string', example: 'attachment; filename="data.json"' },
            },
          },
          description: 'subscriber data object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriberDataSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscribers/:id/bounces',
    describeRoute({
      description: "retrieves a subscriber's bounce records",
      operationId: 'getSubscriberBouncesById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'list of bounce records of a subscriber',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(BounceSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscribers/:id/bounces',
    describeRoute({
      description: "deletes a subscriber's bounce records",
      operationId: 'deleteSubscriberBouncesById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscribers/:id/optin',
    describeRoute({
      description: 'sends an optin confirmation e-mail to a subscriber.',
      operationId: 'subscriberSendOptinById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscribers/query/delete',
    describeRoute({
      description: 'bulk deletes based on an arbitrary SQL expression.',
      operationId: 'deleteSubscriberByQuery',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/query/blocklist',
    describeRoute({
      description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
      operationId: 'blocklistSubscribersQuery',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/query/lists',
    describeRoute({
      description:
        'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
      operationId: 'manageSubscriberListsByQuery',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
