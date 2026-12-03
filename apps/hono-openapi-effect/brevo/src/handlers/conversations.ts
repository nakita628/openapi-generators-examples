import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorModelSchema, ConversationsMessageSchema, ErrorModelResponse } from '../components'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/agentOnlinePing',
    describeRoute({
      description:
        "Sets the agent's status to online for 2-3 minutes. We recommend pinging this endpoint every minute for as long as the agent has to be considered online. You must provide either `agentId` alone, or all three of `agentEmail` + `agentName` + `receivedFrom`.",
      responses: {
        '201': {
          description: 'Status of the agent was set successfully. Response body will be empty.',
        },
        '400': ErrorModelResponse,
      },
      summary: "Sets agent's status to online for 2-3 minutes",
      tags: ['Conversations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentEmail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                "Agent's email address. When sending online pings from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address. If there's no agent with the specified email address in your Brevo organization, a dummy agent will be created automatically.",
            }),
          ),
          agentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
            }),
          ),
          agentName: Schema.optionalKey(Schema.String.annotate({ description: "Agent's name." })),
          receivedFrom: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mark your messages to distinguish messages created by you from the others.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/messages',
    describeRoute({
      description:
        "Send a message as an agent to an existing visitor's conversation. You must provide either `agentId` alone, or all three of `agentEmail` + `agentName` + `receivedFrom` to identify the agent.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    agentId: 'd9nKoegKSjmCtyK78',
                    createdAt: 1482512803740,
                    html: 'Hello! How can I help you?',
                    id: 'eYBEm3gq3zc5ayE2g',
                    isMissed: false,
                    isMissedByVisitor: false,
                    isPushed: false,
                    isTrigger: false,
                    receivedFrom: 'SuperAwesomeHelpdesk',
                    text: 'Hello! How can I help you?',
                    type: 'agent',
                    visitorId: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationsMessageSchema)),
            },
          },
          description: 'Newly created message is returned as a response.',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send a message as an agent',
      tags: ['Conversations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentEmail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                "Agent's email address. When sending messages from a standalone system, it's hard to maintain a 1-to-1 relationship between the users of both systems. In this case, an agent can be specified by their email address.",
            }),
          ),
          agentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>. Alternatively, you can use `agentEmail` + `agentName` + `receivedFrom` instead (all 3 fields required).',
            }),
          ),
          agentName: Schema.optionalKey(Schema.String.annotate({ description: "Agent's name." })),
          receivedFrom: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mark your messages to distinguish messages created by you from the others.',
            }),
          ),
          text: Schema.String.annotate({ description: 'Message text.' }),
          visitorId: Schema.String.annotate({
            description:
              'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/messages/:id',
    describeRoute({
      description: 'Retrieve a single message by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'requested message': {
                  value: {
                    agentId: 'd9nKoegKSjmCtyK78',
                    createdAt: 1482512803740,
                    html: 'Hello! How can I help you?',
                    id: 'eYBEm3gq3zc5ayE2g',
                    isMissed: false,
                    isMissedByVisitor: false,
                    isPushed: false,
                    isTrigger: false,
                    receivedFrom: 'SuperAwesomeHelpdesk',
                    text: 'Hello! How can I help you?',
                    type: 'agent',
                    visitorId: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationsMessageSchema)),
            },
          },
          description: 'Requested message is returned as a response.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the message is not found.',
        },
      },
      summary: 'Get a message',
      tags: ['Conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/messages/:id',
    describeRoute({
      description:
        'Update the text of a message sent by an agent. Only messages of type `agent` can be edited. The `text` and `html` fields of the message will be updated.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'edited message': {
                  value: {
                    agentId: 'd9nKoegKSjmCtyK78',
                    createdAt: 1482512803740,
                    html: 'Good morning! How can I help you?',
                    id: 'eYBEm3gq3zc5ayE2g',
                    isMissed: false,
                    isMissedByVisitor: false,
                    isPushed: false,
                    isTrigger: false,
                    receivedFrom: 'SuperAwesomeHelpdesk',
                    text: 'Good morning! How can I help you?',
                    type: 'agent',
                    visitorId: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationsMessageSchema)),
            },
          },
          description: 'Updated message is returned as a response.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the message is not found.',
        },
      },
      summary: 'Update a message sent by an agent',
      tags: ['Conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ text: Schema.String.annotate({ description: 'The new message text.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/messages/:id',
    describeRoute({
      description:
        'Delete a message sent by an agent. Only messages of type `agent` can be deleted.',
      responses: {
        '204': { description: 'The message was deleted from the conversation.' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the message is not found.',
        },
      },
      summary: 'Delete a message sent by an agent',
      tags: ['Conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/pushedMessages',
    describeRoute({
      description:
        'Send an automated (pushed) message to a visitor on behalf of an agent. Example use cases: order status updates, announcing new features in your web app, etc.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    agentId: 'd9nKoegKSjmCtyK78',
                    createdAt: 1470222622433,
                    html: "Your order has shipped! Here's your tracking number: 9114 5847 3325 9667 4328 88",
                    id: 'AXCR3k9bpSY7bpuh7',
                    isMissed: false,
                    isMissedByVisitor: false,
                    isPushed: true,
                    isTrigger: false,
                    text: "Your order has shipped! Here's your tracking number: 9114 5847 3325 9667 4328 88",
                    type: 'agent',
                    visitorId: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationsMessageSchema)),
            },
          },
          description: 'Newly created message is returned as a response.',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send an automated message to a visitor',
      tags: ['Conversations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Agent ID. It can be found on the agent\'s page or received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a>.',
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.String.annotate({
              description: "Group ID. It can be found on the group's page.",
            }),
          ),
          text: Schema.String.annotate({ description: 'Message text.' }),
          visitorId: Schema.String.annotate({
            description:
              'Visitor\'s ID received <a href="https://developers.brevo.com/docs/conversations-webhooks">from a webhook</a> or generated by you to <a href="https://developers.brevo.com/docs/customize-the-widget#identifying-existing-users">bind an existing user account to Conversations</a>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/pushedMessages/:id',
    describeRoute({
      description: 'Retrieve a single automated (pushed) message by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'requested message': {
                  value: {
                    agentId: 'd9nKoegKSjmCtyK78',
                    createdAt: 1470222622433,
                    html: "Your order has shipped! Here's your tracking number: 9114 5847 3325 9667 4328 88",
                    id: 'AXCR3k9bpSY7bpuh7',
                    isMissed: false,
                    isMissedByVisitor: false,
                    isPushed: true,
                    isTrigger: false,
                    text: "Your order has shipped! Here's your tracking number: 9114 5847 3325 9667 4328 88",
                    type: 'agent',
                    visitorId: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationsMessageSchema)),
            },
          },
          description: 'Requested message is returned as a response.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the message is not found.',
        },
      },
      summary: 'Get an automated message',
      tags: ['Conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/pushedMessages/:id',
    describeRoute({
      description:
        'Update the text of an automated (pushed) message. The `text` and `html` fields of the message will be updated.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'updated message': {
                  value: {
                    agentId: 'd9nKoegKSjmCtyK78',
                    createdAt: 1470222622433,
                    html: "Your order has shipped! Here's your tracking number: 9114 5847 4668 7775 9233 54",
                    id: 'AXCR3k9bpSY7bpuh7',
                    isMissed: false,
                    isMissedByVisitor: false,
                    isPushed: true,
                    isTrigger: false,
                    text: "Your order has shipped! Here's your tracking number: 9114 5847 4668 7775 9233 54",
                    type: 'agent',
                    visitorId: 'kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConversationsMessageSchema)),
            },
          },
          description: 'Updated message is returned as a response.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the message is not found.',
        },
      },
      summary: 'Update an automated message',
      tags: ['Conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ text: Schema.String.annotate({ description: 'The new message text.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/pushedMessages/:id',
    describeRoute({
      description: 'Delete an automated (pushed) message by its ID.',
      responses: {
        '204': { description: 'The message was deleted from the conversation.' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the message is not found.',
        },
      },
      summary: 'Delete an automated message',
      tags: ['Conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/visitorGroup',
    describeRoute({
      description:
        'Assigns a visitor to a specific agent group or removes them from their current group.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { groupId: 'PjRBMhWGen6aRHjif', visitorId: 'AXCR3k9bpSY7bpuh7' },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    groupId: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description: 'group ID the visitor was assigned to',
                      }),
                    ),
                    visitorId: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'visitor ID' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Visitor assigned to group',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Returned when the visitor is not found',
        },
      },
      summary: 'Set visitor group assignment',
      tags: ['Conversations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.Unknown.annotate({
            description: 'Group ID. It can be found on group’s page.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
