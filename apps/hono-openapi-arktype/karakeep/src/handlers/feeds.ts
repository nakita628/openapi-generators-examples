import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FeedIdSchema, ErrorSchema, FeedSchema } from '../components'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    describeRoute({
      operationId: 'listFeeds',
      description: 'Retrieve all RSS feed subscriptions for the authenticated user.',
      summary: 'Get all feeds',
      tags: ['Feeds'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A list of all feeds.',
          content: {
            'application/json': { schema: resolver(type({ feeds: type(FeedSchema).array() })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    describeRoute({
      operationId: 'createFeed',
      description:
        'Create a new RSS feed subscription. The feed will be periodically fetched and matching items will be imported as bookmarks.',
      summary: 'Create a new feed',
      tags: ['Feeds'],
      security: [{ bearerAuth: [] }],
      responses: {
        '201': {
          description: 'The created feed.',
          content: { 'application/json': { schema: resolver(FeedSchema) } },
        },
        '400': {
          description:
            'Bad request — e.g. the maximum number of RSS feeds per user has been reached.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        enabled: 'boolean',
        'importTags?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/:feedId',
    describeRoute({
      operationId: 'getFeed',
      description: 'Retrieve a single RSS feed subscription by its ID.',
      summary: 'Get a single feed',
      tags: ['Feeds'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The requested feed.',
          content: { 'application/json': { schema: resolver(FeedSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ feedId: FeedIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/feeds/:feedId',
    describeRoute({
      operationId: 'deleteFeed',
      description:
        'Delete an RSS feed subscription. Previously imported bookmarks are not affected.',
      summary: 'Delete a feed',
      tags: ['Feeds'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the feed was deleted successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ feedId: FeedIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/feeds/:feedId',
    describeRoute({
      operationId: 'updateFeed',
      description: 'Update an RSS feed subscription. Only provided fields will be changed.',
      summary: 'Update a feed',
      tags: ['Feeds'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The updated feed.',
          content: { 'application/json': { schema: resolver(FeedSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ feedId: FeedIdSchema })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'enabled?': 'boolean',
        'importTags?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/:feedId/fetch',
    describeRoute({
      operationId: 'fetchFeedNow',
      description:
        'Trigger an immediate fetch of the RSS feed. The fetch is enqueued and processed asynchronously.',
      summary: 'Trigger a feed fetch',
      tags: ['Feeds'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the fetch has been enqueued.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ feedId: FeedIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
