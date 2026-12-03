import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CardCreateRequestSchema,
  CardMigrateViewsRequestSchema,
  CardMigrateViewsResponseSchema,
  CardPatchRequestSchema,
  IntegratorCardPayloadResponseSchema,
  PublicCardListResponseSchema,
  PublicCardResponseSchema,
  ErrorResponse,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/extensions/cards-dev/2026-09/sample-response',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get sample card detail response',
      description:
        'Returns an example card detail response. This is the payload with displayed details for a card that will be shown to a user. An app should send this in response to the data fetch request.',
      operationId: 'get-/crm/extensions/cards-dev/2026-09/sample-response_getCardsSampleResponse',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(IntegratorCardPayloadResponseSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get all cards',
      description: 'Returns a list of cards for a given app.',
      operationId: 'get-/crm/extensions/cards-dev/2026-09/{appId}_getAll',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicCardListResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a new card',
      description:
        'Defines a new card that will become active on an account when this app is installed.',
      operationId: 'post-/crm/extensions/cards-dev/2026-09/{appId}_create',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': { schema: resolver(PublicCardResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator('json', CardCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId/views/migrate',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Migrate Card Views',
      description:
        'Swaps a Legacy CRM Card with an App Card in views. Reference the "Migrate a legacy CRM card to an app card" docs for more information',
      operationId:
        'post-/crm/extensions/cards-dev/2026-09/{appId}/views/migrate_/crm/v3/extensions/cards-dev/{appId}/views/migrate',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(CardMigrateViewsResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator('json', CardMigrateViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get a card.',
      description: 'Returns the definition for a card with the given ID.',
      operationId: 'get-/crm/extensions/cards-dev/2026-09/{appId}/{cardId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicCardResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a card',
      description:
        "Permanently deletes a card definition with the given ID. Once deleted, data fetch requests for this card will no longer be sent to your service. This can't be undone.",
      operationId: 'delete-/crm/extensions/cards-dev/2026-09/{appId}/{cardId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a card',
      description: 'Update a card definition with new details.',
      operationId: 'patch-/crm/extensions/cards-dev/2026-09/{appId}/{cardId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicCardResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    validator('json', CardPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
