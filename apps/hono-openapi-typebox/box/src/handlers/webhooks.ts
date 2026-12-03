import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, WebhookSchema, WebhooksSchema } from '../components'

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
      operationId: 'get_webhooks',
      summary: 'List all webhooks',
      description:
        'Returns all defined webhooks for the requesting application.\n\nThis API only returns webhooks that are applied to files or folders that are\nowned by the authenticated user. This means that an admin can not see webhooks\ncreated by a service account unless the admin has access to those folders, and\nvice versa.',
      responses: {
        '200': {
          description: 'Returns a list of webhooks.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhooksSchema)) } },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '400': {
          description: 'Returns an error if the parameters were\nincorrect.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the target item could\nnot be found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if the a webhook for this\ncombination of target, application, and user\nalready exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the webhook could not be found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '400': {
          description: 'Returns an error if the parameters were\nincorrect.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if the application does not\nhave the permission to manage webhooks.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the target item or webhook\ncould not be found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error if the a webhook for this\ncombination of target, application, and user\nalready exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the webhook could not be found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
