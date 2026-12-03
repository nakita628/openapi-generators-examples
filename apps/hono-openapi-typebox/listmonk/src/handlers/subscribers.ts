import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubscriberDataSchema,
  SubscriberSchema,
  NewSubscriberSchema,
  UpdateSubscriberSchema,
  SubscriberQueryRequestSchema,
  BounceSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        results: Type.Optional(Type.Array(SubscriberSchema)),
                        query: Type.Optional(Type.String()),
                        total: Type.Optional(Type.Integer()),
                        per_page: Type.Optional(Type.Integer()),
                        page: Type.Optional(Type.Integer()),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Literal('all', { description: 'Return all results without pagination' }),
            ]),
          ),
          query: Type.Optional(Type.String()),
          order_by: Type.Optional(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('status'),
              Type.Literal('created_at'),
              Type.Literal('updated_at'),
            ]),
          ),
          order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          subscription_status: Type.Optional(Type.String()),
          list_id: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(SubscriberSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NewSubscriberSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(SubscriberSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(SubscriberSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateSubscriberSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriberDataSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Array(BounceSchema)) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SubscriberQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
