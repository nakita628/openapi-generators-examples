import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IncomingWebhookSchema, WebHookSchema } from '../components'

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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description:
        'Gets the list of webHooks registered for this user or API.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'getWebHook',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(WebHookSchema))) } },
          description: 'The list of registered webHooks',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
      summary: 'Gets a list of webHooks',
      tags: ['Outgoing Webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description:
        'Registers the webHook with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'addWebHook',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
          },
          description: 'The webHook was successfully registered',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>an invalid URL</li><li>an invalid event filter</li><li>an unsupported event filter</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '403': { description: 'The maximum number of allowed webHook is reached' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
      summary: 'Registers a WebHook',
      tags: ['Outgoing Webhooks'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Array(
            Type.Union([
              Type.Literal('CONVERSATION.CREATE'),
              Type.Literal('CONVERSATION.UPDATE'),
              Type.Literal('CONVERSATION.ADD_ITEM'),
              Type.Literal('CONVERSATION.UPDATE_ITEM'),
              Type.Literal('USER.INCOMING_CALL'),
              Type.Literal('USER.USER_UPDATED'),
              Type.Literal('USER.USER_SETTING_UPDATED'),
              Type.Literal('USER.SUBMIT_FORM_DATA'),
            ]),
            {
              description:
                'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
            },
          ),
          url: Type.String({ maxLength: 2048, description: 'WebHook callback URL' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks',
    describeRoute({
      description:
        'Unregisters all webHooks of the authenticated user\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'removeWebHooks',
      responses: {
        '204': { description: 'The operation was successful' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
      summary: 'Removes all webHooks',
      tags: ['Outgoing Webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/incoming/create/:conversationId',
    describeRoute({
      description:
        'Create a new webhook. Conversation must exist and creater has to be participant.\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'createIncomingWebhook',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IncomingWebhookSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(IncomingWebhookSchema)) },
          },
          description: 'The created webhook object as JSON string.',
        },
        '400': { description: 'Could not create webhook.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Create a new webhook for existing conversation.',
      tags: ['Incoming Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ conversationId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ maxLength: 2048 })),
          userId: Type.Optional(Type.String({ maxLength: 2048 })),
          description: Type.Optional(Type.String({ maxLength: 2048 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/incoming/user/:userId',
    describeRoute({
      description:
        'Get all webhooks of a special user.\nOauthScopes: READ_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'getIncomingWebhookByUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IncomingWebhookSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IncomingWebhookSchema))),
            },
          },
          description: 'Result successful',
        },
        '400': { description: 'The request cannot be fulfilled due to bad syntax' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Get all webhooks of a special user.',
      tags: ['Incoming Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          searchpointer: Type.Optional(Type.String({ maxLength: 2048 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/incoming/:webhookId',
    describeRoute({
      description: 'Post text items to conversations via slack apps.',
      operationId: 'postWebhookAsSlackMessage',
      responses: {
        '200': { description: 'Message was posted to conversation' },
        '400': { description: 'The request cannot be fulfilled due to bad syntax' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      summary: 'Post text item for conversation via webhook.',
      tags: ['Incoming Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhookId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          fileURL: Type.Optional(Type.String({ description: 'missing documentation' })),
          filename: Type.Optional(Type.String({ description: 'missing documentation' })),
          markdown: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          subject: Type.Optional(Type.String({ description: 'missing documentation' })),
          text: Type.Optional(
            Type.String({
              description:
                'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/incoming/:webhookId',
    describeRoute({
      description:
        'Delete a new webhook. Webhook must exist\nOauthScopes: WRITE_CONVERSATIONS, MANAGE_CONVERSATIONS',
      operationId: 'deleteIncomingWebhook',
      responses: {
        '200': { description: 'The webhook was deleted' },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'Could not find webhook' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_CONVERSATIONS', 'MANAGE_CONVERSATIONS'] }],
      summary: 'Delete an existing webhook',
      tags: ['Incoming Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webhookId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/presence',
    describeRoute({
      description:
        'Registers a webHook that has a presence filter with the given URL and userIds. There is a maximum number of userIds allowed\nOauthScopes: READ_USER',
      operationId: 'addPresenceWebHook',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
          },
          description: 'The webHook was successfully registered',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>an invalid URL</li><li>one or more invalid userIds</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '403': {
          description:
            'The maximum number of allowed userIds is reached or the maximum number of allowed webHook is reached',
        },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: 'Registers Presence WebHook registration',
      tags: ['Outgoing Webhooks'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          url: Type.String({ maxLength: 2048, description: 'WebHook callback URL' }),
          userIds: Type.Array(Type.String({ maxLength: 6500 }), {
            description: 'The IDs of the users to subscribe for their presence',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/presence/:id',
    describeRoute({
      description:
        'Updates a registration of a webHook that has a presence filter. The update can be performed either on the URL and/or the userIds. The new userIds, if any, will override any existing userIds.\nOauthScopes: READ_USER',
      operationId: 'updatePresenceWebHook',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
          },
          description: 'The webHook registration was successfully updated',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>an invalid URL</li><li>one or more invalid userIds</li><li>no input parameter is provided</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '403': { description: 'The maximum number of allowed userIds is reached' },
        '404': { description: 'The webHook does not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER'] }],
      summary: 'Updates a Presence WebHook registration',
      tags: ['Outgoing Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          url: Type.Optional(Type.String({ maxLength: 2048, description: 'WebHook callback URL' })),
          userIds: Type.Optional(
            Type.Array(Type.String({ maxLength: 6500 }), {
              description: 'The IDs of the users to subscribe for their presence',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    describeRoute({
      description:
        'Gets the registered webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'getWebHookById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
          },
          description: 'The registered webHook with the given ID',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the data format of the given id does not match a UUID</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'The webHook does not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
      summary: 'Gets a webHook',
      tags: ['Outgoing Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id',
    describeRoute({
      description:
        'Updates a webHook registration with the given filter and callback URL.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'updateWebHook',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(WebHookSchema)) },
          },
          description: 'The webHook registration was successfully updated',
        },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>an invalid URL</li><li>an invalid event filter</li><li>an unsupported event filter</li><li>no input parameter is provided</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'The webHook does not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
      summary: 'Updates a WebHook registration',
      tags: ['Outgoing Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('CONVERSATION.CREATE'),
                Type.Literal('CONVERSATION.UPDATE'),
                Type.Literal('CONVERSATION.ADD_ITEM'),
                Type.Literal('CONVERSATION.UPDATE_ITEM'),
                Type.Literal('USER.INCOMING_CALL'),
                Type.Literal('USER.USER_UPDATED'),
                Type.Literal('USER.USER_SETTING_UPDATED'),
                Type.Literal('USER.SUBMIT_FORM_DATA'),
              ]),
              {
                description:
                  'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
              },
            ),
          ),
          url: Type.Optional(Type.String({ maxLength: 2048, description: 'WebHook callback URL' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    describeRoute({
      description:
        'Unregisters the webHook with the given ID.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'removeWebHook',
      responses: {
        '204': { description: 'The operation was successful' },
        '400': {
          description:
            'The request cannot be fulfilled due to bad syntax: <ul><li>the data format of the given id does not match a UUID</li><li>a field constraint is violated</li></ul>',
        },
        '401': { description: 'The authentication was not successful' },
        '404': { description: 'The webHook does not exist' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS', 'READ_USER'] }],
      summary: 'Removes a registered webHook',
      tags: ['Outgoing Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    (c) => { throw new Error('Not implemented') },
  )
