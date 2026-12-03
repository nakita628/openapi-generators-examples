import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  WebhookCollectionResponseSchema,
  WebhookResponseSchema,
  WebhookTriggersSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description:
        'Returns a list of Webhooks. By default, this will return metadata on all Webhooks within the account. ',
      operationId: 'getWehooksList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookCollectionResponseSchema) } },
          description: 'Successful Operation',
        },
      },
      summary: 'Get Webhooks List',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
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
              schema: resolver(WebhookResponseSchema),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Add A New Webhook',
      tags: ['Webhooks'],
    }),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    validator(
      'json',
      z.object({
        endpointUrl: z
          .url()
          .meta({
            description: 'The endpoint is where the webhook request will be sent.',
            examples: ['https://example.com/webhook'],
          }),
        resource: z
          .string()
          .meta({
            description: 'Resource identifier for the top folder this webhook is associated with',
            examples: ['/uploads-folder'],
          })
          .exactOptional(),
        responseVersion: z
          .enum(['v1', 'v2'])
          .meta({
            description:
              'What version of webhook request should be sent to the endpoint URL when messages are sent',
            examples: ['v2'],
          })
          .exactOptional(),
        triggers: WebhookTriggersSchema.exactOptional(),
      }),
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
              schema: resolver(WebhookResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Regenerate security token',
      tags: ['Webhooks'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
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
          content: { 'application/json': { schema: resolver(EmptyResponseSchema) } },
          description: 'Successful operation',
        },
      },
      summary: 'Resend a webhook message',
      tags: ['Webhooks'],
    }),
    validator('param', z.object({ activityId: z.string() })),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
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
          content: { 'application/json': { schema: resolver(WebhookResponseSchema) } },
          description: 'Successful Operation',
        },
      },
      summary: 'Get info for a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ include: z.string().exactOptional() })),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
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
              schema: resolver(EmptyResponseSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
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
              schema: resolver(WebhookResponseSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    validator(
      'json',
      z
        .object({
          endpointUrl: z
            .url()
            .meta({
              description: 'New endpoint URL to use for the webhook configuration',
              examples: ['https://example.com/new-endpoint'],
            })
            .exactOptional(),
          resource: z
            .string()
            .meta({
              description: 'Resource identifier of the top folder watched by this webhook.',
              examples: ['/newfolder'],
            })
            .exactOptional(),
          responseVersion: z
            .enum(['v2', 'v1'])
            .meta({
              description: 'Version of the webhooks message to send to the endpoint',
              examples: ['v1'],
            })
            .exactOptional(),
          triggers: WebhookTriggersSchema.exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
