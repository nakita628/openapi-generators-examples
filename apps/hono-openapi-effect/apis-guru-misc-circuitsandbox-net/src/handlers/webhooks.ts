import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IncomingWebhookSchema, WebHookSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description:
        'Gets the list of webHooks registered for this user or API.\nOauthScopes: READ_CONVERSATIONS, READ_USER',
      operationId: 'getWebHook',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebHookSchema))) },
          },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'CONVERSATION.CREATE',
                  'CONVERSATION.UPDATE',
                  'CONVERSATION.ADD_ITEM',
                  'CONVERSATION.UPDATE_ITEM',
                  'USER.INCOMING_CALL',
                  'USER.USER_UPDATED',
                  'USER.USER_SETTING_UPDATED',
                  'USER.SUBMIT_FORM_DATA',
                ]),
              ),
            ),
          ).annotate({
            description:
              'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
          }),
          url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'WebHook callback URL' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IncomingWebhookSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(IncomingWebhookSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IncomingWebhookSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IncomingWebhookSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          searchpointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileURL: Schema.optionalKey(
            Schema.String.annotate({ description: 'missing documentation' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'missing documentation' }),
          ),
          markdown: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'missing documentation' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'missing documentation' }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'WebHook callback URL' }),
          userIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ).annotate({ description: 'The IDs of the users to subscribe for their presence' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'WebHook callback URL' }),
          ),
          userIds: Schema.optionalKey(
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
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 6500, {
                      expected: 'a string of at most 6500 characters',
                    }),
                  ),
                ),
              ),
            ).annotate({ description: 'The IDs of the users to subscribe for their presence' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(WebHookSchema)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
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
                  Schema.Literals([
                    'CONVERSATION.CREATE',
                    'CONVERSATION.UPDATE',
                    'CONVERSATION.ADD_ITEM',
                    'CONVERSATION.UPDATE_ITEM',
                    'USER.INCOMING_CALL',
                    'USER.USER_UPDATED',
                    'USER.USER_SETTING_UPDATED',
                    'USER.SUBMIT_FORM_DATA',
                  ]),
                ),
              ),
            ).annotate({
              description:
                'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'WebHook callback URL' }),
          ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
