import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, WebhookSchema, WebhooksSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      operationId: 'get_webhooks',
      summary: 'List all webhooks',
      description:
        'Returns all defined webhooks for the requesting application.\n\nThis API only returns webhooks that are applied to files or folders that are\nowned by the authenticated user. This means that an admin can not see webhooks\ncreated by a service account unless the admin has access to those folders, and\nvice versa.',
      responses: {
        '200': {
          description: 'Returns a list of webhooks.',
          content: { 'application/json': { schema: resolver(WebhooksSchema) } },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      operationId: 'post_webhooks',
      summary: 'Create webhook',
      description: 'Creates a webhook.',
      responses: {
        '201': {
          description: 'Returns the new webhook object.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '400': {
          description: 'Returns an error if the parameters were\nincorrect.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the target item could\nnot be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description:
            'Returns an error if the a webhook for this\ncombination of target, application, and user\nalready exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Webhooks'],
    }),
    validator(
      'json',
      v.object({
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the item to trigger a webhook.'),
                v.metadata({ examples: ['1231232'] }),
              ),
              type: v.pipe(
                v.picklist(['file', 'folder']),
                v.description('The type of item to trigger a webhook.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The item that will trigger the webhook.'),
        ),
        address: v.pipe(
          v.string(),
          v.description('The URL that is notified by this webhook.'),
          v.metadata({ examples: ['https://example.com/webhooks'] }),
        ),
        triggers: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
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
                'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
                'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
                'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
                'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
              ]),
              v.description('The event name that triggered this webhook.'),
              v.metadata({ examples: ['FILE.UPLOADED'] }),
            ),
          ),
          v.description('An array of event names that this webhook is\nto be triggered for.'),
          v.metadata({ examples: [['FILE.UPLOADED']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    describeRoute({
      operationId: 'get_webhooks_id',
      summary: 'Get webhook',
      description: 'Retrieves a specific webhook.',
      responses: {
        '200': {
          description: 'Returns a webhook object.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the webhook could not be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_id',
    describeRoute({
      operationId: 'put_webhooks_id',
      summary: 'Update webhook',
      description: 'Updates a webhook.',
      responses: {
        '200': {
          description: 'Returns the new webhook object.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        '400': {
          description: 'Returns an error if the parameters were\nincorrect.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the target item or webhook\ncould not be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description:
            'Returns an error if the a webhook for this\ncombination of target, application, and user\nalready exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          target: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the item to trigger a webhook.'),
                  v.metadata({ examples: ['1231232'] }),
                ),
                type: v.pipe(
                  v.picklist(['file', 'folder']),
                  v.description('The type of item to trigger a webhook.'),
                  v.metadata({ examples: ['file'] }),
                ),
              }),
            ),
            v.description('The item that will trigger the webhook.'),
          ),
          address: v.pipe(
            v.string(),
            v.description('The URL that is notified by this webhook.'),
            v.metadata({ examples: ['https://example.com/webhooks'] }),
          ),
          triggers: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                  'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
                  'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
                  'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
                  'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
                ]),
                v.description('The event name that triggered this webhook.'),
                v.metadata({ examples: ['FILE.UPLOADED'] }),
              ),
            ),
            v.description('An array of event names that this webhook is\nto be triggered for.'),
            v.metadata({ examples: [['FILE.UPLOADED']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    describeRoute({
      operationId: 'delete_webhooks_id',
      summary: 'Remove webhook',
      description: 'Deletes a webhook.',
      responses: {
        '204': {
          description:
            'An empty response will be returned when the webhook\nwas successfully deleted.',
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the webhook could not be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
