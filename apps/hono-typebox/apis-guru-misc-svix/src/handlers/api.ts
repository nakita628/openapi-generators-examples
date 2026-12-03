import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AppPortalAccessInSchema,
  ApplicationInSchema,
  ApplicationTokenExpireInSchema,
  EndpointHeadersInSchema,
  EndpointHeadersPatchInSchema,
  EndpointInSchema,
  EndpointSecretRotateInSchema,
  EndpointTransformationInSchema,
  EndpointUpdateSchema,
  EventTypeInSchema,
  EventTypeUpdateSchema,
  IntegrationInSchema,
  IntegrationUpdateSchema,
  MessageInSchema,
  MessageStatusSchema,
  OrderingSchema,
  RecoverInSchema,
  ReplayInSchema,
  StatusCodeClassSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/app/',
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([OrderingSchema], { default: 'descending' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/',
    tbValidator(
      'query',
      Type.Object({
        get_if_exists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
        status_code_class: Type.Optional(Type.Union([StatusCodeClassSchema, Type.Null()])),
        event_types: Type.Optional(
          Type.Union([
            Type.Array(
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                examples: ['user.signup'],
              }),
            ),
            Type.Null(),
          ]),
        ),
        channel: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 128,
              examples: ['project_1337'],
            }),
            Type.Null(),
          ]),
        ),
        before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        endpoint_id: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              minLength: 1,
              maxLength: 256,
              description: "The endpoint's ID or UID",
              examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
            Type.Null(),
          ]),
        ),
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
        status_code_class: Type.Optional(Type.Union([StatusCodeClassSchema, Type.Null()])),
        event_types: Type.Optional(
          Type.Union([
            Type.Array(
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                examples: ['user.signup'],
              }),
            ),
            Type.Null(),
          ]),
        ),
        channel: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 128,
              examples: ['project_1337'],
            }),
            Type.Null(),
          ]),
        ),
        before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([OrderingSchema], { default: 'descending' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        channel: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 128,
              examples: ['project_1337'],
            }),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
        before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', ReplayInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EndpointTransformationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', IntegrationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    tbValidator(
      'param',
      Type.Object({
        integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/integration/:integ_id/',
    tbValidator(
      'param',
      Type.Object({
        integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', IntegrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/integration/:integ_id/',
    tbValidator(
      'param',
      Type.Object({
        integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/key/',
    tbValidator(
      'param',
      Type.Object({
        integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/:integ_id/key/rotate/',
    tbValidator(
      'param',
      Type.Object({
        integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        event_types: Type.Optional(
          Type.Union([
            Type.Array(
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                examples: ['user.signup'],
              }),
            ),
            Type.Null(),
          ]),
        ),
        channel: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 128,
              examples: ['project_1337'],
            }),
            Type.Null(),
          ]),
        ),
        before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        with_content: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    tbValidator(
      'param',
      Type.Object({
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endpoint_id: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              minLength: 1,
              maxLength: 256,
              description: "The endpoint's ID or UID",
              examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
            Type.Null(),
          ]),
        ),
        event_types: Type.Optional(
          Type.Union([
            Type.Array(
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                examples: ['user.signup'],
              }),
            ),
            Type.Null(),
          ]),
        ),
        channel: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 128,
              examples: ['project_1337'],
            }),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
        before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/',
    tbValidator(
      'param',
      Type.Object({
        attempt_id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content/',
    tbValidator(
      'param',
      Type.Object({
        attempt_id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content/',
    tbValidator(
      'param',
      Type.Object({
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/',
    tbValidator(
      'param',
      Type.Object({
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/attempt/',
    tbValidator(
      'param',
      Type.Object({
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        event_types: Type.Optional(
          Type.Union([
            Type.Array(
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                examples: ['user.signup'],
              }),
            ),
            Type.Null(),
          ]),
        ),
        channel: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 128,
              examples: ['project_1337'],
            }),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
        before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend/',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        msg_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app/:app_id/expire-all/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', ApplicationTokenExpireInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/dashboard-access/:app_id/',
    tbValidator(
      'param',
      Type.Object({
        app_id: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/logout/',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/',
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([OrderingSchema], { default: 'descending' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/:task_id/',
    tbValidator(
      'param',
      Type.Object({ task_id: Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/',
    tbValidator(
      'query',
      Type.Object({
        iterator: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^[a-zA-Z0-9\\-_.]+$',
              maxLength: 256,
              examples: ['user.signup'],
            }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        with_content: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type/',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    tbValidator(
      'param',
      Type.Object({
        event_type_name: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          examples: ['user.signup'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name/',
    tbValidator(
      'param',
      Type.Object({
        event_type_name: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          examples: ['user.signup'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name/',
    tbValidator(
      'param',
      Type.Object({
        event_type_name: Type.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          examples: ['user.signup'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expunge: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health/',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([Type.String({ description: "The request's idempotency key" }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
