import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  logout_api_v1_auth_logout__postHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1AuthenticationAppPortalAccessParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
  }),
  v1AuthenticationAppPortalAccessHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1ApplicationListQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Union([
        t.UnionEnum(['ascending', 'descending'], {
          description: 'The sorting order of the returned items',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  }),
  v1ApplicationCreateQuery: t.Object({
    get_if_exists: t.Optional(
      t.Boolean({
        description:
          "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        default: false,
      }),
    ),
  }),
  v1ApplicationCreateHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1ApplicationUpdateParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
  }),
  v1EndpointListParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
  }),
  v1EndpointListQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Union([
        t.UnionEnum(['ascending', 'descending'], {
          description: 'The sorting order of the returned items',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  }),
  v1EndpointCreateParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
  }),
  v1EndpointCreateHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1EndpointGetParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointUpdateParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointDeleteParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  patch_endpointParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointGetSecretParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointRotateSecretParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointRotateSecretHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1EndpointGetStatsParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointGetStatsQuery: t.Object({
    since: t.Optional(t.Union([t.Date(), t.Null()])),
    until: t.Optional(t.Union([t.Date(), t.Null()])),
  }),
  v1EndpointSendExampleParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointSendExampleHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1EndpointRecoverParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointRecoverHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1EndpointGetHeadersParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointUpdateHeadersParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EndpointPatchHeadersParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1EventTypeListQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          example: 'user.signup',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Union([
        t.UnionEnum(['ascending', 'descending'], {
          description: 'The sorting order of the returned items',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    include_archived: t.Optional(
      t.Boolean({
        description:
          'When `true` archived (deleted but not expunged) items are included in the response',
        default: false,
      }),
    ),
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` the full item (including the schema) is included in the response',
        default: false,
      }),
    ),
  }),
  v1EventTypeCreateHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1EventTypeGetParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
    }),
  }),
  v1EventTypeUpdateParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
    }),
  }),
  v1EventTypeDeleteParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
    }),
  }),
  v1EventTypeDeleteQuery: t.Object({
    expunge: t.Optional(
      t.Boolean({
        description:
          'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
        default: false,
      }),
    ),
  }),
  patch_event_typeParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
    }),
  }),
  v1MessageListQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          description: 'Filter response based on the channel',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created before a certain date' }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created after a certain date' }),
        t.Null(),
      ]),
    ),
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` message payloads are included in the response',
        default: true,
      }),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { uniqueItems: true, description: 'Filter response based on the event type' },
        ),
        t.Null(),
      ]),
    ),
  }),
  v1MessageCreateParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
  }),
  v1MessageCreateQuery: t.Object({
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` message payloads are included in the response',
        default: true,
      }),
    ),
  }),
  v1MessageCreateHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1MessageGetParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
  }),
  v1MessageGetQuery: t.Object({
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` message payloads are included in the response',
        default: true,
      }),
    ),
  }),
  v1MessageExpungeContentParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
  }),
  v1MessageBulkExpungeContentParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
  }),
  v1MessageBulkExpungeContentHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1MessageAttemptGetParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
    attempt_id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  }),
  v1MessageAttemptExpungeContentParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
    attempt_id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2' }),
  }),
  v1MessageAttemptListAttemptedDestinationsParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
  }),
  v1MessageAttemptListAttemptedDestinationsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
  }),
  v1MessageAttemptResendParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1MessageAttemptResendHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  v1MessageAttemptListAttemptedMessagesParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1MessageAttemptListAttemptedMessagesQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          description: 'Filter response based on the channel',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t
                .Transform(
                  t.Union([
                    t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
                    t.UnionEnum([0, 1, 2, 3], {
                      title: 'MessageStatus',
                      description: 'Filter response based on the delivery status',
                      default: undefined,
                    }),
                  ]),
                )
                .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
                .Encode((v) => v),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    before: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created before a certain date' }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created after a certain date' }),
        t.Null(),
      ]),
    ),
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` message payloads are included in the response',
        default: true,
      }),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { uniqueItems: true, description: 'Filter response based on the event type' },
        ),
        t.Null(),
      ]),
    ),
  }),
  v1MessageAttemptListByEndpointParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-ep-identifier',
    }),
  }),
  v1MessageAttemptListByEndpointQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t
                .Transform(
                  t.Union([
                    t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
                    t.UnionEnum([0, 1, 2, 3], {
                      title: 'MessageStatus',
                      description: 'Filter response based on the delivery status',
                      default: undefined,
                    }),
                  ]),
                )
                .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
                .Encode((v) => v),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    status_code_class: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t
                .Transform(
                  t.Union([
                    t.Union([
                      t.Literal('0'),
                      t.Literal('100'),
                      t.Literal('200'),
                      t.Literal('300'),
                      t.Literal('400'),
                      t.Literal('500'),
                    ]),
                    t.UnionEnum([0, 100, 200, 300, 400, 500], {
                      title: 'StatusCodeClass',
                      description: 'Filter response based on the HTTP status code',
                      default: undefined,
                    }),
                  ]),
                )
                .Decode((v): 0 | 100 | 200 | 300 | 400 | 500 =>
                  typeof v === 'string' ? JSON.parse(v) : v,
                )
                .Encode((v) => v),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          description: 'Filter response based on the channel',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created before a certain date' }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created after a certain date' }),
        t.Null(),
      ]),
    ),
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` attempt content is included in the response',
        default: true,
      }),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { uniqueItems: true, description: 'Filter response based on the event type' },
        ),
        t.Null(),
      ]),
    ),
  }),
  v1MessageAttemptListByMsgParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-app-identifier',
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'unique-msg-identifier',
    }),
  }),
  v1MessageAttemptListByMsgQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Limit the number of returned items',
      }),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({
          example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          description: 'The iterator returned from a prior invocation',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t
                .Transform(
                  t.Union([
                    t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
                    t.UnionEnum([0, 1, 2, 3], {
                      title: 'MessageStatus',
                      description: 'Filter response based on the delivery status',
                      default: undefined,
                    }),
                  ]),
                )
                .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
                .Encode((v) => v),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    status_code_class: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t
                .Transform(
                  t.Union([
                    t.Union([
                      t.Literal('0'),
                      t.Literal('100'),
                      t.Literal('200'),
                      t.Literal('300'),
                      t.Literal('400'),
                      t.Literal('500'),
                    ]),
                    t.UnionEnum([0, 100, 200, 300, 400, 500], {
                      title: 'StatusCodeClass',
                      description: 'Filter response based on the HTTP status code',
                      default: undefined,
                    }),
                  ]),
                )
                .Decode((v): 0 | 100 | 200 | 300 | 400 | 500 =>
                  typeof v === 'string' ? JSON.parse(v) : v,
                )
                .Encode((v) => v),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          description: 'Filter response based on the channel',
        }),
        t.Null(),
      ]),
    ),
    endpoint_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'unique-ep-identifier',
          description: 'Filter the attempts based on the attempted endpoint',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created before a certain date' }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.Date({ description: 'Only include items created after a certain date' }),
        t.Null(),
      ]),
    ),
    with_content: t.Optional(
      t.Boolean({
        description: 'When `true` attempt content is included in the response',
        default: true,
      }),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { uniqueItems: true, description: 'Filter response based on the event type' },
        ),
        t.Null(),
      ]),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
