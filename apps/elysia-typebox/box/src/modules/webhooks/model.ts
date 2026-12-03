import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  get_webhooksQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_webhooksBody: t.Object({
    target: t.Object(
      {
        id: t.Optional(
          t.String({ example: '1231232', description: 'The ID of the item to trigger a webhook.' }),
        ),
        type: t.Optional(
          t.UnionEnum(['file', 'folder'], {
            example: 'file',
            description: 'The type of item to trigger a webhook.',
            default: undefined,
          }),
        ),
      },
      { description: 'The item that will trigger the webhook.' },
    ),
    address: t.String({
      example: 'https://example.com/webhooks',
      description: 'The URL that is notified by this webhook.',
    }),
    triggers: t.Array(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'FILE.UPLOADED',
          title: 'Webhook Trigger',
          description: 'The event name that triggered this webhook.',
          default: undefined,
        },
      ),
      {
        example: ['FILE.UPLOADED'],
        description: 'An array of event names that this webhook is\nto be triggered for.',
      },
    ),
  }),
  get_webhooks_idParams: t.Object({ webhook_id: t.String() }),
  put_webhooks_idParams: t.Object({ webhook_id: t.String() }),
  put_webhooks_idBody: t.Object({
    target: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '1231232',
              description: 'The ID of the item to trigger a webhook.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['file', 'folder'], {
              example: 'file',
              description: 'The type of item to trigger a webhook.',
              default: undefined,
            }),
          ),
        },
        { description: 'The item that will trigger the webhook.' },
      ),
    ),
    address: t.Optional(
      t.String({
        example: 'https://example.com/webhooks',
        description: 'The URL that is notified by this webhook.',
      }),
    ),
    triggers: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          {
            example: 'FILE.UPLOADED',
            title: 'Webhook Trigger',
            description: 'The event name that triggered this webhook.',
            default: undefined,
          },
        ),
        {
          example: ['FILE.UPLOADED'],
          description: 'An array of event names that this webhook is\nto be triggered for.',
        },
      ),
    ),
  }),
  delete_webhooks_idParams: t.Object({ webhook_id: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
