import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WebhookEndpointsPaginatedSchema,
  WebhookEndpointCreateInputSchema,
  WebhookEndpointSchema,
  WebhookEndpointUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const webhookEndpointsHandler = new Hono()
  .get(
    '/webhook_endpoints',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'List all webhook endpoints',
      description:
        'This endpoint is used to list all webhook endpoints. The listed endpoints do not include their `signing_keys`.',
      operationId: 'findAllWebhookEndpoints',
      responses: {
        '200': {
          description: 'Webhook endpoints',
          content: { 'application/json': { schema: resolver(WebhookEndpointsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_endpoints',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Create a webhook endpoint',
      description:
        "This endpoint is used to create a webhook endpoint. An organization can have at most 10 webhook endpoints. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      operationId: 'createWebhookEndpoint',
      responses: {
        '200': {
          description: 'Webhook endpoint created',
          content: { 'application/json': { schema: resolver(WebhookEndpointSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', WebhookEndpointCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_endpoints/:lago_id',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Retrieve a webhook endpoint',
      description:
        "This endpoint is used to retrieve an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      operationId: 'findWebhookEndpoint',
      responses: {
        '200': {
          description: 'Webhook endpoint',
          content: { 'application/json': { schema: resolver(WebhookEndpointSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_endpoints/:lago_id',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Update a webhook endpoint',
      description:
        "This endpoint is used to update an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      operationId: 'updateWebhookEndpoint',
      responses: {
        '200': {
          description: 'Webhook endpoint updated',
          content: { 'application/json': { schema: resolver(WebhookEndpointSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator('json', WebhookEndpointUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_endpoints/:lago_id',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Delete a webhook endpoint',
      description:
        'This endpoint is used to delete an existing webhook endpoint. The deleted endpoint does not include its `signing_keys`.',
      operationId: 'destroyWebhookEndpoint',
      responses: {
        '200': {
          description: 'Webhook endpoint deleted',
          content: { 'application/json': { schema: resolver(WebhookEndpointSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
