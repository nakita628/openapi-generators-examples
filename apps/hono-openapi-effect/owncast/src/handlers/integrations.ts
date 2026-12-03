import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BaseAPIResponseSchema,
  StatusSchema,
  MessageEventSchema,
  ChatMessagesSchema,
  SystemMessageSchema,
  ChatClientsSchema,
  MessageVisibilityUpdateSchema,
  ModerationUserDetailsSchema,
  AdminConfigValueSchema,
  _204Response,
  _400Response,
  _401Response,
  _404Response,
  _500Response,
  _501Response,
  DefaultResponse,
  _401BasicAuthResponse,
} from '../components'

export const integrationsHandler = new Hono()
  .post(
    '/integrations/chat/system',
    describeRoute({
      summary: 'Send a system message to the chat',
      operationId: 'SendSystemMessage',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Message sent successfully',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/system',
    describeRoute({
      operationId: 'SendSystemMessageOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/chat/system/client/:clientId',
    describeRoute({
      summary: 'Send a system message to a single client',
      operationId: 'SendSystemMessageToConnectedClient',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator('json', Schema.toStandardSchemaV1(SystemMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/system/client/:clientId',
    describeRoute({
      operationId: 'SendSystemMessageToConnectedClientOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/integrations/chat/user',
    describeRoute({
      deprecated: true,
      summary: 'Send a user message to chat',
      operationId: 'SendUserMessage',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: { '400': _400Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/user',
    describeRoute({
      deprecated: true,
      operationId: 'SendUserMessageOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/chat/send',
    describeRoute({
      summary:
        'Send a message to chat as a specific 3rd party bot/integration based on its access token',
      operationId: 'SendIntegrationChatMessage',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Message sent successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/send',
    describeRoute({
      operationId: 'SendIntegrationChatMessageOptions',
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/chat/action',
    describeRoute({
      summary: 'Send a user action to chat',
      operationId: 'SendChatAction',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Action sent successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/action',
    describeRoute({
      operationId: 'SendChatActionOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/chat/messagevisibility',
    describeRoute({
      summary: 'Hide chat message',
      operationId: 'ExternalUpdateMessageVisibility',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Messages updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/messagevisibility',
    describeRoute({
      operationId: 'ExternalUpdateMessageVisibilityOptions',
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/status',
    describeRoute({
      summary: "Get the server's status",
      operationId: 'ExternalGetStatus',
      tags: ['External'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
          },
        },
        '401': _401BasicAuthResponse,
        '404': _404Response,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/streamtitle',
    describeRoute({
      summary: 'Stream title',
      operationId: 'ExternalSetStreamTitle',
      tags: ['External'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Stream title has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/streamtitle',
    describeRoute({
      operationId: 'ExternalSetStreamTitleOptions',
      tags: ['Objects', 'External', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/chat',
    describeRoute({
      summary: 'Get chat history',
      operationId: 'ExternalGetChatMessages',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'List of chat messages',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChatMessagesSchema)) },
          },
        },
        '401': _401Response,
        '501': _501Response,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat',
    describeRoute({
      operationId: 'ExternalGetChatMessagesOptions',
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/clients',
    describeRoute({
      summary: 'Connected clients',
      operationId: 'ExternalGetConnectedChatClients',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'List of chat clients',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChatClientsSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/clients',
    describeRoute({
      operationId: 'ExternalGetConnectedChatClientsOptions',
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/moderation/chat/user/:userId',
    describeRoute({
      summary: "Get a user's details",
      operationId: 'ExternalGetUserDetails',
      tags: ['External', 'Chat'],
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'User information',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModerationUserDetailsSchema)),
            },
          },
        },
        '401': _401BasicAuthResponse,
        '404': _404Response,
        default: DefaultResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
