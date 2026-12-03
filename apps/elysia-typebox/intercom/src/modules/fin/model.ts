import { t, type UnwrapSchema } from 'elysia'
import {
  FinAgentAttachmentSchema,
  FinAgentAttributeErrorsSchema,
  FinAgentConversationMetadataSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
} from '../../components/schemas'

export const FinModel = {
  startFinConversationHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  startFinConversationBody: t.Object({
    conversation_id: t.String({
      example: 'ext-123',
      description: 'The ID of the conversation that is calling Fin via this API.',
    }),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    attachments: t.Optional(
      t.Array(FinAgentAttachmentSchema, {
        maxItems: 10,
        description:
          'An array of attachments to include with the message. Maximum of 10 attachments.',
      }),
    ),
    conversation_metadata: t.Optional(FinAgentConversationMetadataSchema),
    environment: t.Optional(
      t.String({
        example: 'a1b2c3d4e5',
        description:
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
      }),
    ),
    response_format: t.Optional(
      t.UnionEnum(['html', 'markdown'], {
        example: 'html',
        description:
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        default: 'html',
      }),
    ),
  }),
  startFinConversationResponse200: t.Object({
    conversation_id: t.Optional(
      t.String({ example: 'ext-123', description: 'The ID of the conversation.' }),
    ),
    intercom_conversation_id: t.Optional(
      t.String({
        example: '192837465',
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      }),
    ),
    user_id: t.Optional(t.String({ example: 'user-456', description: 'The ID of the user.' })),
    status: t.Optional(
      t.UnionEnum(
        ['thinking', 'replying', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'],
        {
          example: 'thinking',
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          default: undefined,
        },
      ),
    ),
    created_at_ms: t.Optional(
      t.Date({
        example: '2025-01-24T10:00:00.123Z',
        description: 'The timestamp the response was created at, with millisecond precision.',
      }),
    ),
    errors: t.Optional(FinAgentAttributeErrorsSchema),
  }),
  startFinConversationResponse422: t.Object({
    errors: t.Optional(
      t.Object(
        {},
        {
          example: { conversation_id: 'Conversation ID is required' },
          description:
            'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
        },
      ),
    ),
  }),
  replyToFinHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  replyToFinBody: t.Object({
    conversation_id: t.String({ example: '123456', description: 'The ID of the conversation.' }),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    attachments: t.Optional(
      t.Array(FinAgentAttachmentSchema, {
        maxItems: 10,
        description:
          'An array of attachments to include with the message. Maximum of 10 attachments.',
      }),
    ),
    response_format: t.Optional(
      t.UnionEnum(['html', 'markdown'], {
        example: 'html',
        description:
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        default: 'html',
      }),
    ),
  }),
  replyToFinResponse200: t.Object({
    conversation_id: t.Optional(
      t.String({ example: 'ext-123', description: 'The ID of the conversation.' }),
    ),
    intercom_conversation_id: t.Optional(
      t.String({
        example: '192837465',
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      }),
    ),
    user_id: t.Optional(t.String({ example: 'user-456', description: 'The ID of the user.' })),
    status: t.Optional(
      t.UnionEnum(
        ['thinking', 'replying', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'],
        {
          example: 'thinking',
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          default: undefined,
        },
      ),
    ),
    created_at_ms: t.Optional(
      t.Date({
        example: '2025-01-24T10:00:00.123Z',
        description: 'The timestamp the response was created at, with millisecond precision.',
      }),
    ),
    errors: t.Optional(FinAgentAttributeErrorsSchema),
  }),
  replyToFinResponse422: t.Object({
    errors: t.Optional(
      t.Object(
        {},
        {
          example: { conversation_id: 'Conversation ID is required' },
          description:
            'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
        },
      ),
    ),
  }),
  submitFinCsatHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  submitFinCsatBody: t.Object({
    conversation_id: t.String({
      example: 'ext-123',
      description:
        'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
    }),
    rating: t.UnionEnum(['terrible', 'bad', 'ok', 'good', 'amazing'], {
      example: 'amazing',
      description:
        "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
      default: undefined,
    }),
    remark: t.Optional(
      t.String({
        example: 'Fin solved my problem in seconds.',
        description:
          'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
      }),
    ),
  }),
  submitFinCsatResponse200: t.Object({
    conversation_id: t.Optional(
      t.String({ example: 'ext-123', description: 'The external ID of the rated conversation.' }),
    ),
    rating: t.Optional(
      t.UnionEnum(['terrible', 'bad', 'ok', 'good', 'amazing'], {
        example: 'amazing',
        description: 'The rating now recorded on the conversation.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.Literal('rated', { example: 'rated', description: 'The result of the submission.' }),
    ),
  }),
  submitFinCsatResponse422: t.Object({
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { base: 'The rating window for this conversation has closed' },
        description:
          'Validation messages keyed by the field they apply to, or `base` for conversation-level failures.',
      }),
    ),
  }),
  listFinCapabilitiesHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  listFinCapabilitiesBody: t.Object({ user: t.Intersect([FinAgentUserSchema, t.Unknown()]) }),
  listFinCapabilitiesResponse200: t.Object({
    version: t.Optional(
      t.String({
        example: '2.17',
        description: 'The API version the capabilities document was generated for.',
      }),
    ),
    capabilities: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({
              example: 'run_procedure_reset_password_12345',
              description:
                'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
            }),
          ),
          description: t.Optional(
            t.Union([
              t.String({
                example:
                  "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                description:
                  'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
              }),
              t.Null(),
            ]),
          ),
          inputSchema: t.Optional(
            t.Object(
              {},
              {
                description:
                  "A JSON Schema describing the request body to send to the capability's endpoint.",
              },
            ),
          ),
          endpoint: t.Optional(
            t.String({
              example: '/fin/procedures/12345/run',
              description: 'The endpoint path to call to use this capability.',
            }),
          ),
          method: t.Optional(t.String({ example: 'POST', description: 'The HTTP method to use.' })),
        }),
        { description: 'The list of capabilities available to this user, as tool definitions.' },
      ),
    ),
    errors: t.Optional(FinAgentAttributeErrorsSchema),
  }),
  listFinCapabilitiesResponse422: t.Object({
    errors: t.Optional(
      t.Object(
        {},
        {
          example: {
            user: 'Cannot update more than 10 attributes at once. Received 11 attributes.',
          },
          description:
            'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
        },
      ),
    ),
  }),
  askFinHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  askFinBody: t.Object({
    conversation_id: t.String({
      example: 'ext-123',
      description:
        'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
    }),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    conversation_metadata: t.Optional(FinAgentConversationMetadataSchema),
    attachments: t.Optional(
      t.Array(FinAgentAttachmentSchema, {
        maxItems: 10,
        description:
          'An array of attachments to include with the message. Maximum of 10 attachments.',
      }),
    ),
    environment: t.Optional(
      t.String({
        example: 'a1b2c3d4e5',
        description:
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
      }),
    ),
    response_format: t.Optional(
      t.UnionEnum(['html', 'markdown'], {
        example: 'html',
        description:
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        default: 'html',
      }),
    ),
  }),
  askFinResponse200: t.Object({
    conversation_id: t.Optional(
      t.String({ example: 'ext-123', description: 'The external ID of the conversation.' }),
    ),
    intercom_conversation_id: t.Optional(
      t.String({
        example: '192837465',
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      }),
    ),
    user_id: t.Optional(t.String({ example: 'user-456', description: 'The ID of the user.' })),
    status: t.Optional(
      t.UnionEnum(['thinking', 'replying', 'resolved', 'complete'], {
        example: 'thinking',
        description:
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        default: undefined,
      }),
    ),
    created_at_ms: t.Optional(
      t.Date({
        example: '2025-01-24T10:00:00.123Z',
        description: 'The timestamp the response was created at, with millisecond precision.',
      }),
    ),
    errors: t.Optional(FinAgentAttributeErrorsSchema),
  }),
  askFinResponse422: t.Object({
    errors: t.Optional(
      t.Object(
        {},
        {
          example: { conversation_id: 'Conversation ID is required' },
          description:
            'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
        },
      ),
    ),
  }),
  runFinProcedureParams: t.Object({ procedure_id: t.String() }),
  runFinProcedureHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  runFinProcedureBody: t.Object({
    conversation_id: t.String({
      example: 'ext-123',
      description:
        'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
    }),
    user: FinAgentUserSchema,
    message: t.Optional(
      t.Object(
        {
          body: t.String({
            example: 'Starting your refund request.',
            description: 'The body of the message.',
          }),
          author: t.Optional(
            t.UnionEnum(['user', 'agent', 'fin'], {
              example: 'agent',
              description:
                'Accepted but has no effect. The trigger message is always posted as an operator message.',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
        },
      ),
    ),
    conversation_metadata: t.Optional(
      t.Object(
        {
          attributes: t.Optional(
            t.Object(
              {},
              {
                maxProperties: 20,
                example: { order_id: '98765' },
                description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
              },
            ),
          ),
        },
        {
          description:
            'Metadata about the conversation. Only attributes are accepted (no history).',
        },
      ),
    ),
    environment: t.Optional(
      t.String({
        example: 'a1b2c3d4e5',
        description:
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
      }),
    ),
  }),
  runFinProcedureResponse200: t.Object({
    conversation_id: t.Optional(
      t.String({ example: 'ext-123', description: 'The ID of the conversation.' }),
    ),
    intercom_conversation_id: t.Optional(
      t.String({
        example: '192837465',
        description:
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
      }),
    ),
    user_id: t.Optional(t.String({ example: 'user-456', description: 'The ID of the user.' })),
    procedure_id: t.Optional(
      t.String({ example: '12345', description: 'The ID of the procedure that was run.' }),
    ),
    status: t.Optional(
      t.UnionEnum(
        ['thinking', 'replying', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'],
        {
          example: 'thinking',
          description:
            "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
          default: undefined,
        },
      ),
    ),
    created_at_ms: t.Optional(
      t.Date({
        example: '2025-01-24T10:00:00.123Z',
        description: 'The timestamp the response was created at, with millisecond precision.',
      }),
    ),
    errors: t.Optional(FinAgentAttributeErrorsSchema),
  }),
  runFinProcedureResponse422: t.Object({
    errors: t.Optional(
      t.Object(
        {},
        {
          example: { conversation_id: 'Conversation ID is required' },
          description:
            'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
        },
      ),
    ),
  }),
  escalateFinConversationHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  escalateFinConversationBody: t.Union([t.Unknown(), t.Unknown()]),
  escalateFinConversationResponse200: t.Object({
    conversation_id: t.Optional(
      t.String({
        example: 'ext-123',
        description:
          'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
      }),
    ),
    intercom_conversation_id: t.Optional(
      t.String({
        example: '987654321',
        description:
          'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
      }),
    ),
    status: t.Optional(
      t.Literal('escalated', {
        example: 'escalated',
        description: 'The resulting status of the conversation.',
      }),
    ),
  }),
  escalateFinConversationResponse422: t.Object({
    errors: t.Optional(
      t.Object(
        {},
        {
          example: { conversation_id: 'Conversation not found for the given conversation_id' },
          description:
            'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
        },
      ),
    ),
  }),
} as const

export type FinModel = { [k in keyof typeof FinModel]: UnwrapSchema<(typeof FinModel)[k]> }
