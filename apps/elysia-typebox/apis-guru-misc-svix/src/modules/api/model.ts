import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  list_applications_api_v1_app__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    order: t.Optional(
      t.UnionEnum(['ascending', 'descending'], {
        title: 'Ordering',
        description: 'Defines the ordering in a listing of results.',
        default: undefined,
      }),
    ),
  }),
  list_applications_api_v1_app__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  create_application_api_v1_app__postQuery: t.Object({
    get_if_exists: t.Optional(
      t.Boolean({
        title: 'Get If Exists',
        description:
          "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        default: false,
      }),
    ),
  }),
  create_application_api_v1_app__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_application_api_v1_app__app_id___getParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_application_api_v1_app__app_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  update_application_api_v1_app__app_id___putParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  update_application_api_v1_app__app_id___putHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  delete_application_api_v1_app__app_id___deleteParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  delete_application_api_v1_app__app_id___deleteHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___getParams: t.Object(
    {
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
    },
  ),
  list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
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
                      description:
                        'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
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
                      description:
                        'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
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
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { title: 'Event Types' },
        ),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          title: 'Channel',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(t.Union([t.Date({ title: 'Before' }), t.Null()])),
    after: t.Optional(t.Union([t.Date({ title: 'After' }), t.Null()])),
  }),
  list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___getHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___getParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Msg Id',
      description: "The message's ID or eventID",
    }),
  }),
  list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___getQuery: t.Object({
    endpoint_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          title: 'Endpoint Id',
          description: "The endpoint's ID or UID",
        }),
        t.Null(),
      ]),
    ),
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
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
                      description:
                        'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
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
                      description:
                        'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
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
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { title: 'Event Types' },
        ),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          title: 'Channel',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(t.Union([t.Date({ title: 'Before' }), t.Null()])),
    after: t.Optional(t.Union([t.Date({ title: 'After' }), t.Null()])),
  }),
  list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_endpoints_api_v1_app__app_id__endpoint__getParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  list_endpoints_api_v1_app__app_id__endpoint__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    order: t.Optional(
      t.UnionEnum(['ascending', 'descending'], {
        title: 'Ordering',
        description: 'Defines the ordering in a listing of results.',
        default: undefined,
      }),
    ),
  }),
  list_endpoints_api_v1_app__app_id__endpoint__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  create_endpoint_api_v1_app__app_id__endpoint__postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  create_endpoint_api_v1_app__app_id__endpoint__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___getParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  update_endpoint_api_v1_app__app_id__endpoint__endpoint_id___putParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  update_endpoint_api_v1_app__app_id__endpoint__endpoint_id___putHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  delete_endpoint_api_v1_app__app_id__endpoint__endpoint_id___deleteParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  delete_endpoint_api_v1_app__app_id__endpoint__endpoint_id___deleteHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__getParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  update_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__putParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
  }),
  update_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__putHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  patch_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__patchParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
  }),
  patch_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__patchHeaders: t.Object(
    {
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    },
  ),
  list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__getParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          title: 'Channel',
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
                      description:
                        'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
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
    before: t.Optional(t.Union([t.Date({ title: 'Before' }), t.Null()])),
    after: t.Optional(t.Union([t.Date({ title: 'After' }), t.Null()])),
  }),
  list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  recover_failed_webhooks_api_v1_app__app_id__endpoint__endpoint_id__recover__postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
  }),
  recover_failed_webhooks_api_v1_app__app_id__endpoint__endpoint_id__recover__postHeaders: t.Object(
    {
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    },
  ),
  replay_missing_webhooks_api_v1_app__app_id__endpoint__endpoint_id__replay_missing__postParams:
    t.Object({
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
    }),
  replay_missing_webhooks_api_v1_app__app_id__endpoint__endpoint_id__replay_missing__postHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  get_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret__getParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  rotate_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret_rotate__postParams:
    t.Object({
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
    }),
  rotate_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret_rotate__postHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__getParams: t.Object({
    endpoint_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Endpoint Id',
      description: "The endpoint's ID or UID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__getQuery: t.Object({
    since: t.Optional(t.Union([t.Date({ title: 'Since' }), t.Null()])),
    until: t.Optional(t.Union([t.Date({ title: 'Until' }), t.Null()])),
  }),
  get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__getParams:
    t.Object({
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
    }),
  get_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__getHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  set_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__patchParams:
    t.Object({
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
    }),
  set_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__patchHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  list_integrations_api_v1_app__app_id__integration__getParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  list_integrations_api_v1_app__app_id__integration__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 50 })),
  }),
  list_integrations_api_v1_app__app_id__integration__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  create_integration_api_v1_app__app_id__integration__postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  create_integration_api_v1_app__app_id__integration__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_integration_api_v1_app__app_id__integration__integ_id___getParams: t.Object({
    integ_id: t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Integ Id' }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_integration_api_v1_app__app_id__integration__integ_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  update_integration_api_v1_app__app_id__integration__integ_id___putParams: t.Object({
    integ_id: t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Integ Id' }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  update_integration_api_v1_app__app_id__integration__integ_id___putHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  delete_integration_api_v1_app__app_id__integration__integ_id___deleteParams: t.Object({
    integ_id: t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Integ Id' }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  delete_integration_api_v1_app__app_id__integration__integ_id___deleteHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_integration_key_api_v1_app__app_id__integration__integ_id__key__getParams: t.Object({
    integ_id: t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Integ Id' }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_integration_key_api_v1_app__app_id__integration__integ_id__key__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  rotate_integration_key_api_v1_app__app_id__integration__integ_id__key_rotate__postParams:
    t.Object({
      integ_id: t.String({ example: 'integ_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Integ Id' }),
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
    }),
  rotate_integration_key_api_v1_app__app_id__integration__integ_id__key_rotate__postHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  list_messages_api_v1_app__app_id__msg__getParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  list_messages_api_v1_app__app_id__msg__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { title: 'Event Types' },
        ),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          title: 'Channel',
        }),
        t.Null(),
      ]),
    ),
    before: t.Optional(t.Union([t.Date({ title: 'Before' }), t.Null()])),
    after: t.Optional(t.Union([t.Date({ title: 'After' }), t.Null()])),
  }),
  list_messages_api_v1_app__app_id__msg__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  create_message_api_v1_app__app_id__msg__postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  create_message_api_v1_app__app_id__msg__postQuery: t.Object({
    with_content: t.Optional(t.Boolean({ title: 'With Content', default: true })),
  }),
  create_message_api_v1_app__app_id__msg__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_message_api_v1_app__app_id__msg__msg_id___getParams: t.Object({
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Msg Id',
      description: "The message's ID or eventID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_message_api_v1_app__app_id__msg__msg_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_attempts_api_v1_app__app_id__msg__msg_id__attempt__getParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Msg Id',
      description: "The message's ID or eventID",
    }),
  }),
  list_attempts_api_v1_app__app_id__msg__msg_id__attempt__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    endpoint_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          minLength: 1,
          maxLength: 256,
          example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          title: 'Endpoint Id',
          description: "The endpoint's ID or UID",
        }),
        t.Null(),
      ]),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(
          t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
          { title: 'Event Types' },
        ),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 128,
          example: 'project_1337',
          title: 'Channel',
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
                      description:
                        'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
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
    before: t.Optional(t.Union([t.Date({ title: 'Before' }), t.Null()])),
    after: t.Optional(t.Union([t.Date({ title: 'After' }), t.Null()])),
  }),
  list_attempts_api_v1_app__app_id__msg__msg_id__attempt__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_attempt_api_v1_app__app_id__msg__msg_id__attempt__attempt_id___getParams: t.Object({
    attempt_id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Attempt Id' }),
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Msg Id',
      description: "The message's ID or eventID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_attempt_api_v1_app__app_id__msg__msg_id__attempt__attempt_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  expunge_attempt_content_api_v1_app__app_id__msg__msg_id__attempt__attempt_id__content__deleteParams:
    t.Object({
      attempt_id: t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Attempt Id' }),
      msg_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Msg Id',
        description: "The message's ID or eventID",
      }),
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
    }),
  expunge_attempt_content_api_v1_app__app_id__msg__msg_id__attempt__attempt_id__content__deleteHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  expunge_message_payload_api_v1_app__app_id__msg__msg_id__content__deleteParams: t.Object({
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Msg Id',
      description: "The message's ID or eventID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  expunge_message_payload_api_v1_app__app_id__msg__msg_id__content__deleteHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__getParams: t.Object({
    msg_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'Msg Id',
      description: "The message's ID or eventID",
    }),
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
  }),
  list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__getParams:
    t.Object({
      msg_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Msg Id',
        description: "The message's ID or eventID",
      }),
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
    }),
  list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__getQuery:
    t.Object({
      iterator: t.Optional(
        t.Union([
          t.String({ example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
          t.Null(),
        ]),
      ),
      limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
      event_types: t.Optional(
        t.Union([
          t.Array(
            t.String({ pattern: '^[a-zA-Z0-9\\-_.]+$', maxLength: 256, example: 'user.signup' }),
            { title: 'Event Types' },
          ),
          t.Null(),
        ]),
      ),
      channel: t.Optional(
        t.Union([
          t.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 128,
            example: 'project_1337',
            title: 'Channel',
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
                        description:
                          'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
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
      before: t.Optional(t.Union([t.Date({ title: 'Before' }), t.Null()])),
      after: t.Optional(t.Union([t.Date({ title: 'After' }), t.Null()])),
    }),
  list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__getHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  resend_webhook_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__resend__postParams:
    t.Object({
      endpoint_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Endpoint Id',
        description: "The endpoint's ID or UID",
      }),
      msg_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'Msg Id',
        description: "The message's ID or eventID",
      }),
      app_id: t.String({
        pattern: '^[a-zA-Z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 256,
        example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        title: 'App Id',
        description: "The application's ID or UID",
      }),
    }),
  resend_webhook_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__resend__postHeaders:
    t.Object({
      'idempotency-key': t.Optional(
        t.Union([
          t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
          t.Null(),
        ]),
      ),
    }),
  get_app_portal_access_api_v1_auth_app_portal_access__app_id___postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_app_portal_access_api_v1_auth_app_portal_access__app_id___postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  expire_all_api_v1_auth_app__app_id__expire_all__postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  expire_all_api_v1_auth_app__app_id__expire_all__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_dashboard_access_api_v1_auth_dashboard_access__app_id___postParams: t.Object({
    app_id: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 256,
      example: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      title: 'App Id',
      description: "The application's ID or UID",
    }),
  }),
  get_dashboard_access_api_v1_auth_dashboard_access__app_id___postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  logout_api_v1_auth_logout__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_background_tasks_api_v1_background_task__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({ example: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Iterator' }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    order: t.Optional(
      t.UnionEnum(['ascending', 'descending'], {
        title: 'Ordering',
        description: 'Defines the ordering in a listing of results.',
        default: undefined,
      }),
    ),
  }),
  list_background_tasks_api_v1_background_task__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_background_task_api_v1_background_task__task_id___getParams: t.Object({
    task_id: t.String({ example: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2', title: 'Task Id' }),
  }),
  get_background_task_api_v1_background_task__task_id___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  list_event_types_api_v1_event_type__getQuery: t.Object({
    iterator: t.Optional(
      t.Union([
        t.String({
          pattern: '^[a-zA-Z0-9\\-_.]+$',
          maxLength: 256,
          example: 'user.signup',
          title: 'Iterator',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(t.Integer({ maximum: 250, title: 'Limit', default: 50 })),
    with_content: t.Optional(t.Boolean({ title: 'With Content', default: false })),
    include_archived: t.Optional(t.Boolean({ title: 'Include Archived', default: false })),
  }),
  list_event_types_api_v1_event_type__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  create_event_type_api_v1_event_type__postHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  get_event_type_api_v1_event_type__event_type_name___getParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Event Type Name',
    }),
  }),
  get_event_type_api_v1_event_type__event_type_name___getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  update_event_type_api_v1_event_type__event_type_name___putParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Event Type Name',
    }),
  }),
  update_event_type_api_v1_event_type__event_type_name___putHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  delete_event_type_api_v1_event_type__event_type_name___deleteParams: t.Object({
    event_type_name: t.String({
      pattern: '^[a-zA-Z0-9\\-_.]+$',
      maxLength: 256,
      example: 'user.signup',
      title: 'Event Type Name',
    }),
  }),
  delete_event_type_api_v1_event_type__event_type_name___deleteQuery: t.Object({
    expunge: t.Optional(t.Boolean({ title: 'Expunge', default: false })),
  }),
  delete_event_type_api_v1_event_type__event_type_name___deleteHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
  health_api_v1_health__getHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ title: 'Idempotency-Key', description: "The request's idempotency key" }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
