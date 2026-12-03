import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: {
            'application/json': { schema: resolver(type(WebhookWithCursorSchema).array()) },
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
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
                type({
                  id: Paths1webhooks1WebhookIdParameters0Schema,
                  url: 'string',
                  name: 'string',
                  secret: 'string',
                  enabled: 'boolean',
                  eventFilter:
                    Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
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
      type({
        ownerId: type('string').describe(
          'The ID of the owner (team or personal user) whose resources should be returned',
        ),
        url: 'string',
        name: 'string',
        enabled: 'boolean',
        eventFilter: type(
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
        )
          .array()
          .describe(
            'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          ),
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
    validator('param', type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })),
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
    validator('param', type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })),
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
    validator('param', type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })),
    validator(
      'json',
      type({
        'name?': 'string',
        'url?': 'string',
        'enabled?': 'boolean',
        'eventFilter?':
          Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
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
            'application/json': { schema: resolver(type(WebhookEventWithCursorSchema).array()) },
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
      type({
        'sentBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sentAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
