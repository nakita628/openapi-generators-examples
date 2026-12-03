import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    tbValidator(
      'json',
      Type.Object({
        target: Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The ID of the item to trigger a webhook.',
                examples: ['1231232'],
              }),
            ),
            type: Type.Optional(
              Type.Union([Type.Literal('file'), Type.Literal('folder')], {
                description: 'The type of item to trigger a webhook.',
                examples: ['file'],
              }),
            ),
          },
          { description: 'The item that will trigger the webhook.' },
        ),
        address: Type.String({
          description: 'The URL that is notified by this webhook.',
          examples: ['https://example.com/webhooks'],
        }),
        triggers: Type.Array(
          Type.Union(
            [
              Type.Literal('FILE.UPLOADED'),
              Type.Literal('FILE.PREVIEWED'),
              Type.Literal('FILE.DOWNLOADED'),
              Type.Literal('FILE.TRASHED'),
              Type.Literal('FILE.DELETED'),
              Type.Literal('FILE.RESTORED'),
              Type.Literal('FILE.COPIED'),
              Type.Literal('FILE.MOVED'),
              Type.Literal('FILE.LOCKED'),
              Type.Literal('FILE.UNLOCKED'),
              Type.Literal('FILE.RENAMED'),
              Type.Literal('COMMENT.CREATED'),
              Type.Literal('COMMENT.UPDATED'),
              Type.Literal('COMMENT.DELETED'),
              Type.Literal('TASK_ASSIGNMENT.CREATED'),
              Type.Literal('TASK_ASSIGNMENT.UPDATED'),
              Type.Literal('METADATA_INSTANCE.CREATED'),
              Type.Literal('METADATA_INSTANCE.UPDATED'),
              Type.Literal('METADATA_INSTANCE.DELETED'),
              Type.Literal('FOLDER.CREATED'),
              Type.Literal('FOLDER.RENAMED'),
              Type.Literal('FOLDER.DOWNLOADED'),
              Type.Literal('FOLDER.RESTORED'),
              Type.Literal('FOLDER.DELETED'),
              Type.Literal('FOLDER.COPIED'),
              Type.Literal('FOLDER.MOVED'),
              Type.Literal('FOLDER.TRASHED'),
              Type.Literal('WEBHOOK.DELETED'),
              Type.Literal('COLLABORATION.CREATED'),
              Type.Literal('COLLABORATION.ACCEPTED'),
              Type.Literal('COLLABORATION.REJECTED'),
              Type.Literal('COLLABORATION.REMOVED'),
              Type.Literal('COLLABORATION.UPDATED'),
              Type.Literal('SHARED_LINK.DELETED'),
              Type.Literal('SHARED_LINK.CREATED'),
              Type.Literal('SHARED_LINK.UPDATED'),
              Type.Literal('SIGN_REQUEST.COMPLETED'),
              Type.Literal('SIGN_REQUEST.DECLINED'),
              Type.Literal('SIGN_REQUEST.EXPIRED'),
              Type.Literal('SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'),
              Type.Literal('SIGN_REQUEST.SIGN_SIGNER_SIGNED'),
              Type.Literal('SIGN_REQUEST.SIGN_DOCUMENT_CREATED'),
              Type.Literal('SIGN_REQUEST.SIGN_ERROR_FINALIZING'),
            ],
            {
              description: 'The event name that triggered this webhook.',
              examples: ['FILE.UPLOADED'],
            },
          ),
          {
            description: 'An array of event names that this webhook is\nto be triggered for.',
            examples: [['FILE.UPLOADED']],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The ID of the item to trigger a webhook.',
                  examples: ['1231232'],
                }),
              ),
              type: Type.Optional(
                Type.Union([Type.Literal('file'), Type.Literal('folder')], {
                  description: 'The type of item to trigger a webhook.',
                  examples: ['file'],
                }),
              ),
            },
            { description: 'The item that will trigger the webhook.' },
          ),
        ),
        address: Type.Optional(
          Type.String({
            description: 'The URL that is notified by this webhook.',
            examples: ['https://example.com/webhooks'],
          }),
        ),
        triggers: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('FILE.UPLOADED'),
                Type.Literal('FILE.PREVIEWED'),
                Type.Literal('FILE.DOWNLOADED'),
                Type.Literal('FILE.TRASHED'),
                Type.Literal('FILE.DELETED'),
                Type.Literal('FILE.RESTORED'),
                Type.Literal('FILE.COPIED'),
                Type.Literal('FILE.MOVED'),
                Type.Literal('FILE.LOCKED'),
                Type.Literal('FILE.UNLOCKED'),
                Type.Literal('FILE.RENAMED'),
                Type.Literal('COMMENT.CREATED'),
                Type.Literal('COMMENT.UPDATED'),
                Type.Literal('COMMENT.DELETED'),
                Type.Literal('TASK_ASSIGNMENT.CREATED'),
                Type.Literal('TASK_ASSIGNMENT.UPDATED'),
                Type.Literal('METADATA_INSTANCE.CREATED'),
                Type.Literal('METADATA_INSTANCE.UPDATED'),
                Type.Literal('METADATA_INSTANCE.DELETED'),
                Type.Literal('FOLDER.CREATED'),
                Type.Literal('FOLDER.RENAMED'),
                Type.Literal('FOLDER.DOWNLOADED'),
                Type.Literal('FOLDER.RESTORED'),
                Type.Literal('FOLDER.DELETED'),
                Type.Literal('FOLDER.COPIED'),
                Type.Literal('FOLDER.MOVED'),
                Type.Literal('FOLDER.TRASHED'),
                Type.Literal('WEBHOOK.DELETED'),
                Type.Literal('COLLABORATION.CREATED'),
                Type.Literal('COLLABORATION.ACCEPTED'),
                Type.Literal('COLLABORATION.REJECTED'),
                Type.Literal('COLLABORATION.REMOVED'),
                Type.Literal('COLLABORATION.UPDATED'),
                Type.Literal('SHARED_LINK.DELETED'),
                Type.Literal('SHARED_LINK.CREATED'),
                Type.Literal('SHARED_LINK.UPDATED'),
                Type.Literal('SIGN_REQUEST.COMPLETED'),
                Type.Literal('SIGN_REQUEST.DECLINED'),
                Type.Literal('SIGN_REQUEST.EXPIRED'),
                Type.Literal('SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'),
                Type.Literal('SIGN_REQUEST.SIGN_SIGNER_SIGNED'),
                Type.Literal('SIGN_REQUEST.SIGN_DOCUMENT_CREATED'),
                Type.Literal('SIGN_REQUEST.SIGN_ERROR_FINALIZING'),
              ],
              {
                description: 'The event name that triggered this webhook.',
                examples: ['FILE.UPLOADED'],
              },
            ),
            {
              description: 'An array of event names that this webhook is\nto be triggered for.',
              examples: [['FILE.UPLOADED']],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
