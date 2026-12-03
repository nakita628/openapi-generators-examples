import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  WebhookCollectionResponseSchema,
  WebhookResponseSchema,
  WebhookTriggersSchema,
} from '../components'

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
        'Returns a list of Webhooks. By default, this will return metadata on all Webhooks within the account. ',
      operationId: 'getWehooksList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebhookCollectionResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get Webhooks List',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description:
        'Create a new Webhook on your account. Creating a Webhook will require an endpoint URL, a path, what events should trigger a webhook, and what request version to use. ',
      operationId: 'addWebhook',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                'New webhook': {
                  value: {
                    data: {
                      attributes: {
                        created: '2021-03-04T22:22:00-08:00',
                        endpointUrl: 'https://example.com/webhook',
                        failed: true,
                        modified: '2021-03-04T22:23:03-08:00',
                        responseVersion: 'v2',
                        triggers: {
                          resources: {
                            compress: true,
                            copy: true,
                            createFolder: true,
                            delete: true,
                            download: true,
                            extract: true,
                            move: true,
                            rename: true,
                            upload: true,
                          },
                          shares: { formSubmit: true },
                        },
                        verificationToken: '8df8200f7dee90ba4a41abe39c858c6c',
                      },
                      id: 0,
                      relationships: {
                        ownerAccount: { data: { id: 5, type: 'account' } },
                        resource: { data: { id: 234232, type: 'resource' } },
                      },
                      type: 'webhook',
                    },
                    included: [],
                    responseStatus: 201,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Add A New Webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpointUrl: Type.String({
            format: 'uri',
            description: 'The endpoint is where the webhook request will be sent.',
            examples: ['https://example.com/webhook'],
          }),
          resource: Type.Optional(
            Type.String({
              description: 'Resource identifier for the top folder this webhook is associated with',
              examples: ['/uploads-folder'],
            }),
          ),
          responseVersion: Type.Optional(
            Type.Union([Type.Literal('v1'), Type.Literal('v2')], {
              description:
                'What version of webhook request should be sent to the endpoint URL when messages are sent',
              examples: ['v2'],
            }),
          ),
          triggers: Type.Optional(WebhookTriggersSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/regenerate-token/:id',
    describeRoute({
      description:
        'This endpoint will allow you to regenerate the security token for a webhook if you believe it’s been compromised in any way. ',
      operationId: 'regenerateWebhookToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    data: {
                      attributes: {
                        created: '2021-03-04T22:22:00-08:00',
                        endpointUrl: 'https://example.com/webhook',
                        failed: true,
                        modified: '2021-03-04T22:23:03-08:00',
                        responseVersion: 'v2',
                        triggers: {
                          resources: {
                            compress: true,
                            copy: true,
                            createFolder: true,
                            delete: true,
                            download: true,
                            extract: true,
                            move: true,
                            rename: true,
                            upload: true,
                          },
                          shares: { formSubmit: true },
                        },
                        verificationToken: '771820badeefa22a4a41abe39c858c6c',
                      },
                      id: 0,
                      relationships: {
                        ownerAccount: { data: { id: 23422, type: 'account' } },
                        resource: { data: { id: 134122, type: 'resource' } },
                      },
                      type: 'webhook',
                    },
                    included: [],
                    responseStatus: 200,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Regenerate security token',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/resend/:activityId',
    describeRoute({
      description:
        'This endpoint will allow you to resend a webhook that was previously sent. Resent webhooks will send exactly the same as the original webhook with the exception of the “sent” timestamp. Activity IDs can be retrieve from the webhook logs in your account or via GET /activity/webhooks',
      operationId: 'resendWebhookActivityEntry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmptyResponseSchema)) },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Resend a webhook message',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ activityId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    describeRoute({
      description:
        'Returns the metadata for a specific webhook. Webhook IDs can be retrieve from GET /webhooks',
      operationId: 'getWebhookById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebhookResponseSchema)) },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get info for a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    describeRoute({
      description:
        'Deleted the specified webhook. This will not affect logs or any resources the webhook is connected to. ',
      operationId: 'deleteWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'Delete operation OK': { value: { data: [], responseStatus: 200 } } },
              schema: resolver(toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Sucessful operation',
        },
      },
      summary: 'Delete a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id',
    describeRoute({
      description:
        'Update the specified webhook. Updated webhooks will take effect immediately and could impact active workflows. Please be certain the webhook is not currently in use prior to updating. \n\nYou only need to send the portions of the webhook configuration you wish to change, rather than the entire webhook object.',
      operationId: 'updateWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Updated webhook': {
                  value: {
                    data: {
                      attributes: {
                        created: '2021-03-04T22:22:00-08:00',
                        endpointUrl: 'https://example.com/new-endpoint',
                        failed: true,
                        modified: '2021-03-04T22:23:03-08:00',
                        responseVersion: 'v1',
                        triggers: {
                          resources: {
                            compress: true,
                            copy: true,
                            createFolder: true,
                            delete: true,
                            download: true,
                            extract: true,
                            move: true,
                            rename: true,
                            upload: true,
                          },
                          shares: { formSubmit: true },
                        },
                        verificationToken: '8df822322dee90ba4a41abe39c858c11',
                      },
                      id: 0,
                      relationships: {
                        ownerAccount: { data: { id: 23422, type: 'account' } },
                        resource: { data: { id: 433, type: 'resource' } },
                      },
                      type: 'webhook',
                    },
                    included: [],
                    responseStatus: 200,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Update a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            endpointUrl: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'New endpoint URL to use for the webhook configuration',
                examples: ['https://example.com/new-endpoint'],
              }),
            ),
            resource: Type.Optional(
              Type.String({
                description: 'Resource identifier of the top folder watched by this webhook.',
                examples: ['/newfolder'],
              }),
            ),
            responseVersion: Type.Optional(
              Type.Union([Type.Literal('v2'), Type.Literal('v1')], {
                description: 'Version of the webhooks message to send to the endpoint',
                examples: ['v1'],
              }),
            ),
            triggers: Type.Optional(WebhookTriggersSchema),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
