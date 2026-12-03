import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ feeds: Schema.Array(FeedSchema) })),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeedSchema)) },
          },
        },
        '400': {
          description:
            'Bad request — e.g. the maximum number of RSS feeds per user has been reached.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
          enabled: Schema.Boolean,
          importTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeedSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema }))),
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
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeedSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          importTags: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
