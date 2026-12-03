import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
