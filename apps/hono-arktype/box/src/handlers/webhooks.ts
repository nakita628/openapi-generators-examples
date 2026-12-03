import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator(
      'json',
      type({
        target: type({
          'id?': type('string').describe('The ID of the item to trigger a webhook.'),
          'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
        }).describe('The item that will trigger the webhook.'),
        address: type('string').describe('The URL that is notified by this webhook.'),
        triggers: type(
          type
            .enumerated(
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
            )
            .describe('The event name that triggered this webhook.'),
        )
          .array()
          .describe('An array of event names that this webhook is\nto be triggered for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:webhook_id', sValidator('param', type({ webhook_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: 'string' })),
    sValidator(
      'json',
      type({
        'target?': type({
          'id?': type('string').describe('The ID of the item to trigger a webhook.'),
          'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
        }).describe('The item that will trigger the webhook.'),
        'address?': type('string').describe('The URL that is notified by this webhook.'),
        'triggers?': type(
          type
            .enumerated(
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
            )
            .describe('The event name that triggered this webhook.'),
        )
          .array()
          .describe('An array of event names that this webhook is\nto be triggered for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:webhook_id', sValidator('param', type({ webhook_id: 'string' })), (c) => { throw new Error('Not implemented') })
