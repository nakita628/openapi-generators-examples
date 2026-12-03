import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the item to trigger a webhook.',
                jsonSchemaExamples: ['1231232'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['file', 'folder']).annotate({
                description: 'The type of item to trigger a webhook.',
                jsonSchemaExamples: ['file'],
              }),
            ),
          }).annotate({ description: 'The item that will trigger the webhook.' }),
          address: Schema.String.annotate({
            description: 'The URL that is notified by this webhook.',
            jsonSchemaExamples: ['https://example.com/webhooks'],
          }),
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
              'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
              'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
              'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
              'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
            ]).annotate({
              description: 'The event name that triggered this webhook.',
              jsonSchemaExamples: ['FILE.UPLOADED'],
            }),
          ).annotate({
            description: 'An array of event names that this webhook is\nto be triggered for.',
            jsonSchemaExamples: [['FILE.UPLOADED']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the item to trigger a webhook.',
                  jsonSchemaExamples: ['1231232'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['file', 'folder']).annotate({
                  description: 'The type of item to trigger a webhook.',
                  jsonSchemaExamples: ['file'],
                }),
              ),
            }).annotate({ description: 'The item that will trigger the webhook.' }),
          ),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that is notified by this webhook.',
              jsonSchemaExamples: ['https://example.com/webhooks'],
            }),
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
                'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
                'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
                'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
                'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
              ]).annotate({
                description: 'The event name that triggered this webhook.',
                jsonSchemaExamples: ['FILE.UPLOADED'],
              }),
            ).annotate({
              description: 'An array of event names that this webhook is\nto be triggered for.',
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
