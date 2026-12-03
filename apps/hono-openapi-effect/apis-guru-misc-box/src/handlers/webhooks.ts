import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, WebhookSchema, WebhooksSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description:
        'Returns all defined webhooks for the requesting application.\n\nThis API only returns webhooks that are applied to files or folders that are\nowned by the authenticated user. This means that an admin can not see webhooks\ncreated by a service account unless the admin has access to those folders, and\nvice versa.',
      operationId: 'get_webhooks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhooksSchema)) },
          },
          description: 'Returns a list of webhooks.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all webhooks',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description: 'Creates a webhook.',
      operationId: 'post_webhooks',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
          description: 'Returns the new webhook object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the parameters were\nincorrect.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the target item could\nnot be found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the a webhook for this\ncombination of target, application, and user\nalready exists.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.annotate({
            description: 'The URL that is notified by this webhook',
            jsonSchemaExamples: ['https://example.com/webhooks'],
          }),
          target: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the item to trigger a webhook',
                jsonSchemaExamples: ['1231232'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['file', 'folder']).annotate({
                description: 'The type of item to trigger a webhook',
                jsonSchemaExamples: ['file'],
              }),
            ),
          }).annotate({ description: 'The item that will trigger the webhook' }),
          triggers: Schema.Array(
            Schema.Literals([
              'FILE.UPLOADED',
              'FILE.PREVIEWED',
              'FILE.DOWNLOADED',
              'FILE.TRASHED',
              'FILE.DELETED',
              'FILE.RESTORED',
              'FILE.COPIED',
              'FILE.MOVED',
              'FILE.LOCKED',
              'FILE.UNLOCKED',
              'FILE.RENAMED',
              'COMMENT.CREATED',
              'COMMENT.UPDATED',
              'COMMENT.DELETED',
              'TASK_ASSIGNMENT.CREATED',
              'TASK_ASSIGNMENT.UPDATED',
              'METADATA_INSTANCE.CREATED',
              'METADATA_INSTANCE.UPDATED',
              'METADATA_INSTANCE.DELETED',
              'FOLDER.CREATED',
              'FOLDER.RENAMED',
              'FOLDER.DOWNLOADED',
              'FOLDER.RESTORED',
              'FOLDER.DELETED',
              'FOLDER.COPIED',
              'FOLDER.MOVED',
              'FOLDER.TRASHED',
              'WEBHOOK.DELETED',
              'COLLABORATION.CREATED',
              'COLLABORATION.ACCEPTED',
              'COLLABORATION.REJECTED',
              'COLLABORATION.REMOVED',
              'COLLABORATION.UPDATED',
              'SHARED_LINK.DELETED',
              'SHARED_LINK.CREATED',
              'SHARED_LINK.UPDATED',
              'SIGN_REQUEST.COMPLETED',
              'SIGN_REQUEST.DECLINED',
              'SIGN_REQUEST.EXPIRED',
            ]).annotate({
              description: 'The event name that triggered this webhook',
              jsonSchemaExamples: ['FILE.UPLOADED'],
            }),
          ).annotate({
            description: 'An array of event names that this webhook is\nto be triggered for',
            jsonSchemaExamples: [['FILE.UPLOADED']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    describeRoute({
      description: 'Retrieves a specific webhook',
      operationId: 'get_webhooks_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
          description: 'Returns a webhook object',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the webhook could not be found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get webhook',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_id',
    describeRoute({
      description: 'Updates a webhook.',
      operationId: 'put_webhooks_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
          description: 'Returns the new webhook object.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the parameters were\nincorrect.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the target item or webhook\ncould not be found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the a webhook for this\ncombination of target, application, and user\nalready exists.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update webhook',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that is notified by this webhook',
              jsonSchemaExamples: ['https://example.com/webhooks'],
            }),
          ),
          target: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the item to trigger a webhook',
                  jsonSchemaExamples: ['1231232'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['file', 'folder']).annotate({
                  description: 'The type of item to trigger a webhook',
                  jsonSchemaExamples: ['file'],
                }),
              ),
            }).annotate({ description: 'The item that will trigger the webhook' }),
          ),
          triggers: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'FILE.UPLOADED',
                'FILE.PREVIEWED',
                'FILE.DOWNLOADED',
                'FILE.TRASHED',
                'FILE.DELETED',
                'FILE.RESTORED',
                'FILE.COPIED',
                'FILE.MOVED',
                'FILE.LOCKED',
                'FILE.UNLOCKED',
                'FILE.RENAMED',
                'COMMENT.CREATED',
                'COMMENT.UPDATED',
                'COMMENT.DELETED',
                'TASK_ASSIGNMENT.CREATED',
                'TASK_ASSIGNMENT.UPDATED',
                'METADATA_INSTANCE.CREATED',
                'METADATA_INSTANCE.UPDATED',
                'METADATA_INSTANCE.DELETED',
                'FOLDER.CREATED',
                'FOLDER.RENAMED',
                'FOLDER.DOWNLOADED',
                'FOLDER.RESTORED',
                'FOLDER.DELETED',
                'FOLDER.COPIED',
                'FOLDER.MOVED',
                'FOLDER.TRASHED',
                'WEBHOOK.DELETED',
                'COLLABORATION.CREATED',
                'COLLABORATION.ACCEPTED',
                'COLLABORATION.REJECTED',
                'COLLABORATION.REMOVED',
                'COLLABORATION.UPDATED',
                'SHARED_LINK.DELETED',
                'SHARED_LINK.CREATED',
                'SHARED_LINK.UPDATED',
                'SIGN_REQUEST.COMPLETED',
                'SIGN_REQUEST.DECLINED',
                'SIGN_REQUEST.EXPIRED',
              ]).annotate({
                description: 'The event name that triggered this webhook',
                jsonSchemaExamples: ['FILE.UPLOADED'],
              }),
            ).annotate({
              description: 'An array of event names that this webhook is\nto be triggered for',
              jsonSchemaExamples: [['FILE.UPLOADED']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    describeRoute({
      description: 'Deletes a webhook.',
      operationId: 'delete_webhooks_id',
      responses: {
        '204': {
          description:
            'An empty response will be returned when the webhook\nwas successfully deleted.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the webhook could not be found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove webhook',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
