import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WebhookWithCursorSchema,
  WebhookEventWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      summary: 'List webhooks',
      description: 'List webhooks',
      operationId: 'list-webhooks',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(WebhookWithCursorSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      summary: 'Create a webhook',
      description: 'Create a new webhook.\n',
      operationId: 'create-webhook',
      tags: ['Webhooks'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: Paths1webhooks1WebhookIdParameters0Schema,
                  url: z.string(),
                  name: z.string(),
                  secret: z.string(),
                  enabled: z.boolean(),
                  eventFilter: z.lazy(
                    () =>
                      Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
                  ),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      z.object({
        ownerId: z
          .string()
          .meta({
            description:
              'The ID of the owner (team or personal user) whose resources should be returned',
          }),
        url: z.string(),
        name: z.string(),
        enabled: z.boolean(),
        eventFilter: z
          .array(
            z.lazy(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          )
          .meta({
            description:
              'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    describeRoute({
      summary: 'Retrieve a webhook',
      description: 'Retrieve the webhook with the provided ID',
      operationId: 'retrieve-webhook',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1webhooks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    describeRoute({
      summary: 'Delete a webhook',
      description: 'Delete the webhook with the provided ID.\n',
      operationId: 'delete-webhook',
      tags: ['Webhooks'],
      responses: {
        '204': { description: 'Webhook deleted' },
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhookId',
    describeRoute({
      summary: 'Update a webhook',
      description: 'Update the webhook with the provided ID.\n',
      operationId: 'update-webhook',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1webhooks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        url: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        eventFilter: z
          .lazy(
            () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId/events',
    describeRoute({
      summary: 'List webhook events',
      description:
        'Retrieve a list of events that have been sent to this webhook, with optional filtering by timestamp.\n',
      operationId: 'list-webhook-events',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(z.array(WebhookEventWithCursorSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        sentBefore: z.iso.datetime({ offset: true }).exactOptional(),
        sentAfter: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
