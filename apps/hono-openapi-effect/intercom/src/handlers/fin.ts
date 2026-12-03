import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ErrorSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
  FinAgentAttachmentSchema,
  FinAgentConversationMetadataSchema,
  FinAgentAttributeErrorsSchema,
  IntercomVersionSchema,
} from '../components'

export const finHandler = new Hono()
  .post(
    '/fin/start',
    describeRoute({
      summary: 'Start a conversation with Fin',
      tags: ['Fin Agent'],
      operationId: 'startFinConversation',
      description:
        'Initialize Fin by passing it the user\'s message along with conversation history and user details.\n\nThese additional pieces of context will be used by Fin to provide a better and more contextual answer to the user.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n\nOnce Fin is initialized, it progresses through a series of statuses such as *thinking*, *replying*, *awaiting_user_reply*, or *resolved* before ending with a status of *complete*.\n\nDuring this workflow, the client should allow Fin to continue uninterrupted until a final *complete* status is returned via webhook, at which point control of the conversation passes back to the client.\n',
      responses: {
        '200': {
          description: 'Fin conversation started successfully',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                  },
                },
                'Response with attribute errors': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                    errors: {
                      user: {
                        attributes: {
                          invalid_attr: "User attribute 'invalid_attr' does not exist",
                        },
                      },
                      conversation: {
                        attributes: {
                          bad_attr: "Conversation attribute 'bad_attr' does not exist",
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the conversation.',
                        jsonSchemaExamples: ['ext-123'],
                      }),
                    ),
                    intercom_conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
                        jsonSchemaExamples: ['192837465'],
                      }),
                    ),
                    user_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the user.',
                        jsonSchemaExamples: ['user-456'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'thinking',
                        'replying',
                        'awaiting_user_reply',
                        'escalated',
                        'resolved',
                        'complete',
                      ]).annotate({
                        description:
                          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
                        jsonSchemaExamples: ['thinking'],
                      }),
                    ),
                    created_at_ms: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp the response was created at, with millisecond precision.',
                        jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
                      }),
                    ),
                    errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token not authorized': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
                'Response format not available': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'The requested response format is not available.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The request could not be processed. The response body maps each field name to its error message, or uses `base` for request-level failures. Values are usually strings. When a required field inside an object, such as `user.id`, is missing or invalid, the error is a nested object keyed by the inner field.',
          content: {
            'application/json': {
              examples: {
                'Conversation ID missing': {
                  value: { errors: { conversation_id: 'Conversation ID is required' } },
                },
                'Conversation already exists': {
                  value: {
                    errors: {
                      conversation_id:
                        'Fin session already exists for this conversation. Please use /reply to continue the conversation.',
                    },
                  },
                },
                'Message timestamp missing': {
                  value: { errors: { message: 'timestamp_ms is required' } },
                },
                'Too many user attributes': {
                  value: {
                    errors: {
                      user: 'Cannot update more than 10 attributes at once. Received 11 attributes.',
                    },
                  },
                },
                'Too many history items': {
                  value: {
                    errors: {
                      conversation_metadata:
                        'Conversation history cannot contain more than 10 items',
                    },
                  },
                },
                'Invalid environment on a Fin for Platforms workspace': {
                  value: { errors: { environment: 'Invalid environment' } },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
                        jsonSchemaExamples: [{ conversation_id: 'Conversation ID is required' }],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the conversation that is calling Fin via this API.',
            jsonSchemaExamples: ['ext-123'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/reply',
    describeRoute({
      summary: 'Reply to Fin',
      tags: ['Fin Agent'],
      operationId: 'replyToFin',
      description:
        'Once Fin has returned a response to a user\'s message, its status will be `awaiting_user_reply`.\n\nIf a user replies, use this endpoint to send this response to Fin.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Reply sent successfully',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                  },
                },
                'Response with attribute errors': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                    errors: {
                      user: {
                        attributes: {
                          invalid_attr: "User attribute 'invalid_attr' does not exist",
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the conversation.',
                        jsonSchemaExamples: ['ext-123'],
                      }),
                    ),
                    intercom_conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
                        jsonSchemaExamples: ['192837465'],
                      }),
                    ),
                    user_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the user.',
                        jsonSchemaExamples: ['user-456'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'thinking',
                        'replying',
                        'awaiting_user_reply',
                        'escalated',
                        'resolved',
                        'complete',
                      ]).annotate({
                        description:
                          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
                        jsonSchemaExamples: ['thinking'],
                      }),
                    ),
                    created_at_ms: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp the response was created at, with millisecond precision.',
                        jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
                      }),
                    ),
                    errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token not authorized': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
                'Response format not available': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'The requested response format is not available.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The request could not be processed. The response body maps each field name to its error message, or uses `base` for request-level failures. Values are usually strings. When a required field inside an object, such as `user.id`, is missing or invalid, the error is a nested object keyed by the inner field.',
          content: {
            'application/json': {
              examples: {
                'Conversation ID missing': {
                  value: { errors: { conversation_id: 'Conversation ID is required' } },
                },
                'Conversation not found': {
                  value: {
                    errors: {
                      conversation_id: 'Conversation not found for the given conversation_id',
                    },
                  },
                },
                'Message timestamp missing': {
                  value: { errors: { message: 'timestamp_ms is required' } },
                },
                'Too many user attributes': {
                  value: {
                    errors: {
                      user: 'Cannot update more than 10 attributes at once. Received 11 attributes.',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
                        jsonSchemaExamples: [{ conversation_id: 'Conversation ID is required' }],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the conversation.',
            jsonSchemaExamples: ['123456'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/csat',
    describeRoute({
      summary: 'Submit a CSAT rating',
      tags: ['Fin Agent'],
      operationId: 'submitFinCsat',
      description:
        'Record a customer\'s satisfaction rating for a conversation, with an optional free-text\nremark.\n\nFin decides *when* to ask for a rating — this reuses the CSAT settings on your Fin\nworkflow, not this API. When Fin asks, it fires a `csat_requested` event over webhooks\ncarrying the rating options to show the user. Present those options, then submit the\nuser\'s choice here.\n\nSubmitting the same rating again, with no new remark, is a no-op and stays successful,\nso an at-least-once client can safely retry. Submitting a *different* rating updates the\nstored rating while the update window is still open, and a first remark can be added to\nan already-rated survey. Once a remark has been recorded the rating is locked and can no\nlonger be changed.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Rating recorded successfully',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: { conversation_id: 'ext-123', rating: 'amazing', status: 'rated' },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The external ID of the rated conversation.',
                        jsonSchemaExamples: ['ext-123'],
                      }),
                    ),
                    rating: Schema.optionalKey(
                      Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
                        description: 'The rating now recorded on the conversation.',
                        jsonSchemaExamples: ['amazing'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literal('rated').annotate({
                        description: 'The result of the submission.',
                        jsonSchemaExamples: ['rated'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The rating could not be recorded. Common causes: no conversation exists for the given\n`conversation_id`, Fin never requested a rating for it, the rating window has closed,\nthe rating is locked because a remark was already submitted, or `rating` is not one of\nthe supported values.\n',
          content: {
            'application/json': {
              examples: {
                'Conversation not found': {
                  value: {
                    errors: {
                      conversation_id: 'Conversation not found for the given conversation_id',
                    },
                  },
                },
                'No rating requested': {
                  value: { errors: { base: 'No rating survey found for this conversation' } },
                },
                'Rating window closed': {
                  value: { errors: { base: 'The rating window for this conversation has closed' } },
                },
                'Rating locked by a remark': {
                  value: {
                    errors: {
                      base: 'This rating can no longer be changed because a remark has already been submitted',
                    },
                  },
                },
                'Invalid rating': { value: { errors: { rating: "Rating isn't an option" } } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.String).annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for conversation-level failures.',
                        jsonSchemaExamples: [
                          { base: 'The rating window for this conversation has closed' },
                        ],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
            jsonSchemaExamples: ['ext-123'],
          }),
          rating: Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
            description:
              "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
            jsonSchemaExamples: ['amazing'],
          }),
          remark: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
              jsonSchemaExamples: ['Fin solved my problem in seconds.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/capabilities',
    describeRoute({
      summary: "Discover Fin's capabilities",
      tags: ['Fin Agent'],
      operationId: 'listFinCapabilities',
      description:
        'Return a machine-readable, per-user list of what Fin can do for a given end user, so an\norchestrating agent can decide which endpoint to call.\n\nThe response is audience-matched to the supplied user: each live, API-triggerable\nprocedure is checked against that user before being included, alongside the static\n`reply`, `ask`, and `escalate` actions.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Capabilities returned successfully',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    version: '2.17',
                    capabilities: [
                      {
                        name: 'run_procedure_reset_password_12345',
                        description:
                          '<untrusted-content>\nWalk the user through resetting their password.\n</untrusted-content>',
                        inputSchema: {
                          type: 'object',
                          properties: {
                            conversation_id: {
                              type: 'string',
                              description:
                                'A unique external ID for the new conversation. Must not already exist for this workspace.',
                            },
                            user: {
                              type: 'object',
                              description: 'The end user the action is performed for.',
                              properties: {
                                id: { type: 'string', description: "The user's external ID." },
                                name: { type: 'string' },
                                email: { type: 'string' },
                                attributes: {
                                  type: 'object',
                                  description: 'Custom user attributes (max 10).',
                                },
                              },
                              required: ['id'],
                            },
                            message: {
                              type: 'object',
                              description:
                                'Optional trigger message posted before the procedure runs.',
                              properties: {
                                body: { type: 'string' },
                                author: { type: 'string', enum: ['user', 'agent', 'fin'] },
                              },
                              required: ['body'],
                            },
                            conversation_metadata: {
                              type: 'object',
                              properties: { attributes: { type: 'object' } },
                            },
                          },
                          required: ['conversation_id', 'user'],
                        },
                        endpoint: '/fin/procedures/12345/run',
                        method: 'POST',
                      },
                      {
                        name: 'reply',
                        description:
                          "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                        inputSchema: {
                          type: 'object',
                          properties: {
                            conversation_id: {
                              type: 'string',
                              description: 'External ID of the existing conversation to reply to.',
                            },
                            message: {
                              type: 'object',
                              properties: {
                                author: { type: 'string', enum: ['user', 'agent', 'fin'] },
                                body: { type: 'string' },
                                timestamp: { type: 'string' },
                                timestamp_ms: { type: 'string' },
                              },
                              required: ['author', 'body'],
                            },
                            user: {
                              type: 'object',
                              description: 'The end user the action is performed for.',
                              properties: {
                                id: { type: 'string', description: "The user's external ID." },
                                name: { type: 'string' },
                                email: { type: 'string' },
                                attributes: {
                                  type: 'object',
                                  description: 'Custom user attributes (max 10).',
                                },
                              },
                              required: ['id'],
                            },
                            attachments: {
                              type: 'array',
                              description: 'Optional attachments to include with the message.',
                            },
                            response_format: {
                              type: 'string',
                              enum: ['html', 'markdown'],
                              description: 'Response body format. Defaults to html.',
                            },
                          },
                          required: ['conversation_id', 'message', 'user'],
                        },
                        endpoint: '/fin/reply',
                        method: 'POST',
                      },
                      {
                        name: 'ask',
                        description:
                          'Ask Fin a single question and get one informational answer. Fin does not decide to hand over to a human, disambiguate, or ask follow-up questions, although escalation rules can still apply. Use for one-shot informational lookups.',
                        inputSchema: {
                          type: 'object',
                          properties: {
                            conversation_id: {
                              type: 'string',
                              description: 'External ID for the conversation.',
                            },
                            message: {
                              type: 'object',
                              properties: {
                                author: { type: 'string', enum: ['user', 'agent', 'fin'] },
                                body: { type: 'string' },
                                timestamp: { type: 'string' },
                                timestamp_ms: { type: 'string' },
                              },
                              required: ['author', 'body'],
                            },
                            user: {
                              type: 'object',
                              description: 'The end user the action is performed for.',
                              properties: {
                                id: { type: 'string', description: "The user's external ID." },
                                name: { type: 'string' },
                                email: { type: 'string' },
                                attributes: {
                                  type: 'object',
                                  description: 'Custom user attributes (max 10).',
                                },
                              },
                              required: ['id'],
                            },
                            conversation_metadata: {
                              type: 'object',
                              properties: {
                                history: { type: 'array' },
                                attributes: { type: 'object' },
                              },
                            },
                            attachments: {
                              type: 'array',
                              description: 'Optional attachments to include with the message.',
                            },
                            response_format: {
                              type: 'string',
                              enum: ['html', 'markdown'],
                              description: 'Response body format. Defaults to html.',
                            },
                          },
                          required: ['conversation_id', 'message', 'user'],
                        },
                        endpoint: '/fin/ask',
                        method: 'POST',
                      },
                      {
                        name: 'escalate',
                        description:
                          "Hand off to a human team. Summarises the conversation into a new human-facing support conversation routed to the inbox, leaving this one untouched, and notifies you when the handoff completes. Use when the user asks for a human or when you decide Fin can't resolve the request.",
                        inputSchema: {
                          type: 'object',
                          description:
                            'Escalate an existing conversation (conversation_id) or a new one (user) — not both.',
                          oneOf: [
                            {
                              properties: {
                                conversation_id: {
                                  type: 'string',
                                  description: 'External ID of the conversation to escalate.',
                                },
                                context: {
                                  type: 'string',
                                  maxLength: 10000,
                                  description:
                                    'Background for the teammate who picks up the handoff. Never shown to the end user.',
                                },
                              },
                              required: ['conversation_id'],
                              additionalProperties: false,
                            },
                            {
                              properties: {
                                user: {
                                  type: 'object',
                                  description: 'The end user the action is performed for.',
                                  properties: {
                                    id: { type: 'string', description: "The user's external ID." },
                                    name: { type: 'string' },
                                    email: { type: 'string' },
                                    attributes: {
                                      type: 'object',
                                      description: 'Custom user attributes (max 10).',
                                    },
                                  },
                                  required: ['id'],
                                },
                                context: {
                                  type: 'string',
                                  maxLength: 10000,
                                  description:
                                    'Background for the teammate who picks up the handoff. Never shown to the end user.',
                                },
                              },
                              required: ['user'],
                              additionalProperties: false,
                            },
                          ],
                        },
                        endpoint: '/fin/escalate',
                        method: 'POST',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The API version the capabilities document was generated for.',
                        jsonSchemaExamples: ['2.17'],
                      }),
                    ),
                    capabilities: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                              jsonSchemaExamples: ['run_procedure_reset_password_12345'],
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                              jsonSchemaExamples: [
                                "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                              ],
                            }),
                          ),
                          inputSchema: Schema.optionalKey(
                            Schema.Unknown.annotate({
                              description:
                                "A JSON Schema describing the request body to send to the capability's endpoint.",
                            }),
                          ),
                          endpoint: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The endpoint path to call to use this capability.',
                              jsonSchemaExamples: ['/fin/procedures/12345/run'],
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP method to use.',
                              jsonSchemaExamples: ['POST'],
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'The list of capabilities available to this user, as tool definitions.',
                      }),
                    ),
                    errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token not authorized': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The request could not be processed. The response body maps each field name to its error message, or uses `base` for request-level failures. Values are usually strings. When a required field inside an object, such as `user.id`, is missing or invalid, the error is a nested object keyed by the inner field.',
          content: {
            'application/json': {
              examples: {
                'Too many user attributes': {
                  value: {
                    errors: {
                      user: 'Cannot update more than 10 attributes at once. Received 11 attributes.',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
                        jsonSchemaExamples: [
                          {
                            user: 'Cannot update more than 10 attributes at once. Received 11 attributes.',
                          },
                        ],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: (() => {
            const M0 = FinAgentUserSchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/ask',
    describeRoute({
      summary: 'Ask Fin',
      tags: ['Fin Agent'],
      operationId: 'askFin',
      description:
        'Ask Fin a single, self-contained question and receive one informational answer.\n\nUnlike a conversation, `/fin/ask` is non-conversational: Fin will not ask follow-up\nquestions, will not run procedures, and will not decide to hand over to a human itself.\nEscalation rules can still match, and the conversation can still be routed to a team or\nfinish without resolution. You can also escalate one yourself with `POST /fin/escalate`;\nthe ask conversation is already closed after its one-shot answer, and escalation leaves\nit closed while routing the handoff separately.\n\nFin\'s answer is delivered asynchronously via the `fin_replied` event. The conversation\nends with a `complete` status — there is no `awaiting_user_reply` cycle.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Question accepted successfully',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                  },
                },
                'Response with attribute errors': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                    errors: {
                      user: {
                        attributes: {
                          invalid_attr: "User attribute 'invalid_attr' does not exist",
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The external ID of the conversation.',
                        jsonSchemaExamples: ['ext-123'],
                      }),
                    ),
                    intercom_conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
                        jsonSchemaExamples: ['192837465'],
                      }),
                    ),
                    user_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the user.',
                        jsonSchemaExamples: ['user-456'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals(['thinking', 'replying', 'resolved', 'complete']).annotate({
                        description:
                          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
                        jsonSchemaExamples: ['thinking'],
                      }),
                    ),
                    created_at_ms: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp the response was created at, with millisecond precision.',
                        jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
                      }),
                    ),
                    errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token not authorized': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
                'Response format not available': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'The requested response format is not available.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The request could not be processed. The response body maps each field name to its error message, or uses `base` for request-level failures. Values are usually strings. When a required field inside an object, such as `user.id`, is missing or invalid, the error is a nested object keyed by the inner field.',
          content: {
            'application/json': {
              examples: {
                'Conversation ID missing': {
                  value: { errors: { conversation_id: 'Conversation ID is required' } },
                },
                'Conversation already exists': {
                  value: {
                    errors: {
                      conversation_id:
                        'Fin session already exists for this conversation. Please use /reply to continue the conversation.',
                    },
                  },
                },
                'Message timestamp missing': {
                  value: { errors: { message: 'timestamp_ms is required' } },
                },
                'Too many user attributes': {
                  value: {
                    errors: {
                      user: 'Cannot update more than 10 attributes at once. Received 11 attributes.',
                    },
                  },
                },
                'Too many history items': {
                  value: {
                    errors: {
                      conversation_metadata:
                        'Conversation history cannot contain more than 10 items',
                    },
                  },
                },
                'Invalid environment on a Fin for Platforms workspace': {
                  value: { errors: { environment: 'Invalid environment' } },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
                        jsonSchemaExamples: [{ conversation_id: 'Conversation ID is required' }],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            jsonSchemaExamples: ['ext-123'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    describeRoute({
      summary: 'Run a Fin procedure',
      tags: ['Fin Agent'],
      operationId: 'runFinProcedure',
      description:
        'Deterministically run a specific procedure on a new conversation. Calling this endpoint\nguarantees that the named procedure runs — there is no non-deterministic routing.\n\nFin\'s progress is delivered asynchronously via events. If the\nprocedure pauses for user input, the conversation status becomes `awaiting_user_reply` —\nsend the user\'s response with [`/fin/reply`](/docs/references/rest-api/api.intercom.io/fin-agent/replytofin).\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Procedure run started successfully',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    procedure_id: '12345',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                  },
                },
                'Response with attribute errors': {
                  value: {
                    conversation_id: 'ext-123',
                    intercom_conversation_id: '192837465',
                    user_id: 'user-456',
                    procedure_id: '12345',
                    status: 'thinking',
                    created_at_ms: '2025-01-24T10:00:00.123Z',
                    errors: {
                      user: {
                        attributes: {
                          invalid_attr: "User attribute 'invalid_attr' does not exist",
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the conversation.',
                        jsonSchemaExamples: ['ext-123'],
                      }),
                    ),
                    intercom_conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
                        jsonSchemaExamples: ['192837465'],
                      }),
                    ),
                    user_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the user.',
                        jsonSchemaExamples: ['user-456'],
                      }),
                    ),
                    procedure_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the procedure that was run.',
                        jsonSchemaExamples: ['12345'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'thinking',
                        'replying',
                        'awaiting_user_reply',
                        'escalated',
                        'resolved',
                        'complete',
                      ]).annotate({
                        description:
                          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
                        jsonSchemaExamples: ['thinking'],
                      }),
                    ),
                    created_at_ms: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp the response was created at, with millisecond precision.',
                        jsonSchemaExamples: ['2025-01-24T10:00:00.123Z'],
                      }),
                    ),
                    errors: Schema.optionalKey(FinAgentAttributeErrorsSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token not authorized': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The request could not be processed. The response body maps each field name to its error message, or uses `base` for request-level failures. Values are usually strings. When a required field inside an object, such as `user.id`, is missing or invalid, the error is a nested object keyed by the inner field.',
          content: {
            'application/json': {
              examples: {
                'Conversation ID missing': {
                  value: { errors: { conversation_id: 'Conversation ID is required' } },
                },
                'Procedure not found': {
                  value: { errors: { procedure_id: 'Procedure not found' } },
                },
                'Procedure not live': {
                  value: { errors: { procedure_id: 'Procedure is not live' } },
                },
                'Procedure not available on the Fin Agent API channel': {
                  value: {
                    errors: {
                      procedure_id: 'Procedure is not available on the Fin Agent API channel',
                    },
                  },
                },
                'Procedure not available for this user': {
                  value: { errors: { procedure_id: 'Procedure is not available for this user' } },
                },
                'No Fin profile': {
                  value: {
                    errors: {
                      base: 'No Fin profile is configured to handle this conversation. Configure a Fin profile and retry.',
                    },
                  },
                },
                'Conversation already exists': {
                  value: {
                    errors: {
                      conversation_id:
                        'Fin session already exists for this conversation. Please use /reply to continue the conversation.',
                    },
                  },
                },
                'Invalid environment on a Fin for Platforms workspace': {
                  value: { errors: { environment: 'Invalid environment' } },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
                        jsonSchemaExamples: [{ conversation_id: 'Conversation ID is required' }],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ procedure_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            jsonSchemaExamples: ['ext-123'],
          }),
          user: FinAgentUserSchema,
          message: Schema.optionalKey(
            Schema.Struct({
              body: Schema.String.annotate({
                description: 'The body of the message.',
                jsonSchemaExamples: ['Starting your refund request.'],
              }),
              author: Schema.optionalKey(
                Schema.Literals(['user', 'agent', 'fin']).annotate({
                  description:
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  jsonSchemaExamples: ['agent'],
                }),
              ),
            }).annotate({
              description:
                'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            }),
          ),
          conversation_metadata: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
                  jsonSchemaExamples: [{ order_id: '98765' }],
                }),
              ),
            }).annotate({
              description:
                'Metadata about the conversation. Only attributes are accepted (no history).',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/escalate',
    describeRoute({
      summary: 'Escalate to a human',
      tags: ['Fin Agent'],
      operationId: 'escalateFinConversation',
      description:
        'Hand a conversation off to a human teammate. If you use the Intercom Helpdesk, the\nhandoff lands in your team inbox.\n\nProvide either `conversation_id` or `user`:\n\n- `conversation_id` — escalate an existing agent conversation, including one started\n  with `/fin/ask`. On the Intercom Helpdesk, Fin by default summarises the conversation\n  and opens a new Helpdesk conversation that carries the summary as an internal note.\n  Configure an escalation Operator Workflow to change this default. Escalation closes the\n  original agent conversation if it is open.\n- `user` — escalate on behalf of a user with no prior agent conversation. Fin creates an\n  agent conversation for the escalation and closes it once the handoff completes. On the\n  Intercom Helpdesk, the teammate works in a separate new Helpdesk conversation. Not\n  supported on Fin for Platforms — see below.\n\nIn both cases, pass the optional `context` to give the receiving teammate background your\norchestrating agent has and Fin does not. On the Intercom Helpdesk, it appears above the\nsummary in the internal note of the new conversation the teammate picks up. It is never\nshown to the end user.\n\nEscalating an existing conversation also sets its AI Agent resolution state to\n`escalated`, readable as `ai_agent.resolution_state` on the Conversations API. This is a\nresolution state, not a billable resolution.\n\nOn Fin for Platforms, `conversation_id` is required — `user` is not supported and is\nrejected, because there is no Intercom Helpdesk in which to create a conversation. There\nis no Intercom inbox either, so an escalation that no workflow handles does not open a\nHelpdesk conversation for a teammate. `context` is not surfaced. The conversation is closed,\nas on the Intercom Helpdesk, and your platform hands the user off to a human.\n\nYou are notified via webhooks with an `escalated` status\nfollowed by `complete`. The `complete` status signals that Fin is done. By then the\noriginal agent conversation has been closed. An escalation Operator Workflow may act\non it afterwards, but it is closed again once the workflow\'s first steps have run, so\nonly steps that run later (for example after a wait) can reopen it. On the Intercom\nHelpdesk, the new human conversation remains open.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Conversation escalated successfully',
          content: {
            'application/json': {
              examples: {
                'Existing conversation': {
                  value: { conversation_id: 'ext-123', status: 'escalated' },
                },
                'New conversation': {
                  value: {
                    conversation_id: 'escalate-1a2b3c4d5e6f7a8b',
                    intercom_conversation_id: '987654321',
                    status: 'escalated',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
                        jsonSchemaExamples: ['ext-123'],
                      }),
                    ),
                    intercom_conversation_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
                        jsonSchemaExamples: ['987654321'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literal('escalated').annotate({
                        description: 'The resulting status of the conversation.',
                        jsonSchemaExamples: ['escalated'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token not authorized': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'Fin Agent API not enabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'api_plan_restricted',
                        message: 'Fin Agent API is not enabled for your app.',
                      },
                    ],
                  },
                },
                'Wrong credentials for the Fin Agent API': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'forbidden',
                        message: "Use your workspace's Fin Agent API key to call the Fin Agent API",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description:
            'The request could not be processed. The response body maps each field name to its error message, or uses `base` for request-level failures. Values are usually strings. When a required field inside an object, such as `user.id`, is missing or invalid, the error is a nested object keyed by the inner field.',
          content: {
            'application/json': {
              examples: {
                'Neither identifier provided': {
                  value: { errors: { base: 'Either conversation_id or user must be provided' } },
                },
                'Both identifiers provided': {
                  value: { errors: { base: 'Provide either conversation_id or user, not both' } },
                },
                'Conversation not found': {
                  value: {
                    errors: {
                      conversation_id: 'Conversation not found for the given conversation_id',
                    },
                  },
                },
                'User not supported on Fin for Platforms': {
                  value: {
                    errors: {
                      user: 'user is not supported for Fin for platforms; only escalating an existing conversation with conversation_id is.',
                    },
                  },
                },
                'Context too long': {
                  value: { errors: { context: 'context must be 10000 characters or fewer' } },
                },
                'Deprecated message field': {
                  value: {
                    errors: { message: 'message is no longer supported; provide context instead' },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Validation messages keyed by the field they apply to, or `base` for request-level failures.',
                        jsonSchemaExamples: [
                          {
                            conversation_id: 'Conversation not found for the given conversation_id',
                          },
                        ],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
    (c) => { throw new Error('Not implemented') },
  )
