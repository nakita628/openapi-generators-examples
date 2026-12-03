import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FeedIdSchema, ErrorSchema, FeedSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(Type.Object({ feeds: Type.Array(FeedSchema) }))),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeedSchema)) } },
        },
        '400': {
          description:
            'Bad request — e.g. the maximum number of RSS feeds per user has been reached.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 100 }),
          url: Type.String({ format: 'uri', maxLength: 2000 }),
          enabled: Type.Boolean(),
          importTags: Type.Optional(Type.Boolean({ default: false })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeedSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ feedId: FeedIdSchema }))),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ feedId: FeedIdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeedSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ feedId: FeedIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
          url: Type.Optional(Type.String({ format: 'uri', maxLength: 2000 })),
          enabled: Type.Optional(Type.Boolean()),
          importTags: Type.Optional(Type.Boolean()),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Feed not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ feedId: FeedIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
