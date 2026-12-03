import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      summary: 'Get multiple webhooks',
      description:
        '<b>Required scope: </b><code>webhooks:read</code>\n\nGet the compact representation of all webhooks your app has registered for the authenticated user in the given workspace.',
      tags: ['Webhooks'],
      operationId: 'getWebhooks',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested webhooks.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(WebhookResponseSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:read'] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        resource: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'active',
                'created_at',
                'delivery_retry_count',
                'failure_deletion_timestamp',
                'filters',
                'filters.action',
                'filters.fields',
                'filters.resource_subtype',
                'last_failure_at',
                'last_failure_content',
                'last_success_at',
                'next_attempt_after',
                'offset',
                'path',
                'resource',
                'resource.name',
                'target',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      summary: 'Establish a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:write</code>\n\nEstablishing a webhook is a two-part process. First, a simple HTTP POST\nrequest initiates the creation similar to creating any other resource.\n\nNext, in the middle of this request comes the confirmation handshake.\nWhen a webhook is created, we will send a test POST to the target with an\n`X-Hook-Secret` header. The target must respond with a `200 OK` or `204\nNo Content` and a matching `X-Hook-Secret` header to confirm that this\nwebhook subscription is indeed expected. We strongly recommend storing\nthis secret to be used to verify future webhook event signatures.\n\nThe POST request to create the webhook will then return with the status\nof the request. If you do not acknowledge the webhook’s confirmation\nhandshake it will fail to setup, and you will receive an error in\nresponse to your attempt to create it. This means you need to be able to\nreceive and complete the webhook *while* the POST request is in-flight\n(in other words, have a server that can handle requests asynchronously).\n\nInvalid hostnames like localhost will receive a 403 Forbidden status code.\n\n```\n# Request\ncurl -H "Authorization: Bearer <personal_access_token>" \\\n-X POST https://app.asana.com/api/1.0/webhooks \\\n-d "resource=8675309" \\\n-d "target=https://example.com/receive-webhook/7654"\n```\n\n```\n# Handshake sent to https://example.com/\nPOST /receive-webhook/7654\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Handshake response sent by example.com\nHTTP/1.1 200\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Response\nHTTP/1.1 201\n{\n  "data": {\n    "gid": "43214",\n    "resource": {\n      "gid": "8675309",\n      "name": "Bugs"\n    },\n    "target": "https://example.com/receive-webhook/7654",\n    "active": false,\n    "last_success_at": null,\n    "last_failure_at": null,\n    "last_failure_content": null\n  },\n  "X-Hook-Secret": "b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81"\n}\n```',
      tags: ['Webhooks'],
      operationId: 'createWebhook',
      responses: {
        '201': {
          description: 'Successfully created the requested webhook.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: WebhookResponseSchema.exactOptional(),
                  'X-Hook-Secret': z
                    .string()
                    .meta({
                      description:
                        'The secret to be used to verify future webhook event signatures.',
                      examples: [
                        'b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:write'] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'active',
                'created_at',
                'delivery_retry_count',
                'failure_deletion_timestamp',
                'filters',
                'filters.action',
                'filters.fields',
                'filters.resource_subtype',
                'last_failure_at',
                'last_failure_content',
                'last_success_at',
                'next_attempt_after',
                'resource',
                'resource.name',
                'target',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WebhookRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_gid',
    describeRoute({
      summary: 'Get a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:read</code>\n\nReturns the full record for the given webhook.',
      tags: ['Webhooks'],
      operationId: 'getWebhook',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested webhook.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: WebhookResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:read'] }],
    }),
    validator('param', z.object({ webhook_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'active',
                'created_at',
                'delivery_retry_count',
                'failure_deletion_timestamp',
                'filters',
                'filters.action',
                'filters.fields',
                'filters.resource_subtype',
                'last_failure_at',
                'last_failure_content',
                'last_success_at',
                'next_attempt_after',
                'resource',
                'resource.name',
                'target',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_gid',
    describeRoute({
      summary: 'Update a webhook',
      description:
        "<b>Required scope: </b><code>webhooks:write</code>\n\nAn existing webhook's filters can be updated by making a PUT request on the URL for that webhook. Note that the webhook's previous `filters` array will be completely overwritten by the `filters` sent in the PUT request.",
      tags: ['Webhooks'],
      operationId: 'updateWebhook',
      responses: {
        '200': {
          description: 'Successfully updated the webhook.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: WebhookResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:write'] }],
    }),
    validator('param', z.object({ webhook_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'active',
                'created_at',
                'delivery_retry_count',
                'failure_deletion_timestamp',
                'filters',
                'filters.action',
                'filters.fields',
                'filters.resource_subtype',
                'last_failure_at',
                'last_failure_content',
                'last_success_at',
                'next_attempt_after',
                'resource',
                'resource.name',
                'target',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WebhookUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_gid',
    describeRoute({
      summary: 'Delete a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:delete</code>\n\nThis method *permanently* removes a webhook. Note that it may be possible to receive a request that was already in flight after deleting the webhook, but no further requests will be issued.',
      tags: ['Webhooks'],
      operationId: 'deleteWebhook',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested webhook.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['webhooks:delete'] }],
    }),
    validator('param', z.object({ webhook_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
