import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BoardSchema, PinSchema, PinterestLibErrorSchema, SummaryPinSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/boards',
    describeRoute({
      operationId: 'search_user_boards/get',
      summary: "Search user's boards",
      description:
        'Search for boards for the "operation user_account". This includes boards of all board types.\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(BoardSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:read_secret'] },
        { client_credentials: ['boards:read', 'boards:read_secret'] },
      ],
      tags: ['search'],
    }),
    validator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        query: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/partner/pins',
    describeRoute({
      operationId: 'search_partner_pins',
      summary: 'Search pins by a given search term',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet the top 10 Pins by a given search term.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(SummaryPinSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read', 'pins:read'] }],
      tags: ['search'],
    }),
    validator(
      'query',
      v.object({
        term: v.string(),
        country_code: v.string(),
        bookmark: v.optional(v.string()),
        locale: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/pins',
    describeRoute({
      operationId: 'search_user_pins/list',
      summary: "Search user's Pins",
      description:
        'Search for pins for the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  bookmark: v.optional(v.nullable(v.string())),
                  items: v.array(PinSchema),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        {
          pinterest_oauth2: ['boards:read', 'boards:read_secret', 'pins:read', 'pins:read_secret'],
        },
      ],
      tags: ['search'],
    }),
    validator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        query: v.string(),
        bookmark: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
