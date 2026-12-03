import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ReviewSchema, ReviewPagesSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(ReviewPagesSchema) } }, description: 'OK' },
      },
      summary:
        'Find reviews for a particular App and marketplace. Results are automatically paginated when limit is set',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    describeRoute({
      description:
        '- Only authenticated users are able to post reviews\n- Returns the newly created review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': {
          description:
            'Forbidden - Users must have owned the app before they can post a review; Anonymous users cannot post reviews',
        },
        '409': { description: 'Already Exists - The User has already reviewed this app' },
        default: { content: { '*/*': { schema: resolver(ReviewSchema) } }, description: 'OK' },
      },
      summary: 'Post a review from a User and returns the new post',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator(
      'query',
      v.object({
        appId: v.string(),
        userId: v.string(),
        userAccountId: v.optional(v.string()),
        headline: v.string(),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        description: v.string(),
        type: v.optional(v.string()),
        mustOwnApp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        autoApprove: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:reviewId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Review is not found' },
        default: { content: { '*/*': { schema: resolver(ReviewSchema) } }, description: 'OK' },
      },
      summary: 'Find a Review within a particular App and marketplace',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', v.object({ reviewId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews/:reviewId',
    describeRoute({
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': { description: 'Forbidden - Anonymous users cannot update reviews' },
        '404': { description: 'Not Found - This review was not found' },
        default: { content: { '*/*': { schema: resolver(ReviewSchema) } }, description: 'OK' },
      },
      summary: 'Update a review from a User and returns the new post',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', v.object({ reviewId: v.string() })),
    validator(
      'query',
      v.object({
        userId: v.string(),
        userAccountId: v.string(),
        headline: v.string(),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        description: v.string(),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews/:reviewId',
    describeRoute({
      description: '- Only the review author is able to remove their review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Remove a review',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', v.object({ reviewId: v.string() })),
    validator('query', v.object({ userId: v.string(), userAccountId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reviews/:reviewId',
    describeRoute({
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': { description: 'Forbidden - Anonymous users cannot update reviews' },
        '404': { description: 'Not Found - This review was not found' },
        default: { content: { '*/*': { schema: resolver(ReviewSchema) } }, description: 'OK' },
      },
      summary: 'Update a review fields',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', v.object({ reviewId: v.string() })),
    validator(
      'query',
      v.object({
        userId: v.string(),
        userAccountId: v.optional(v.string()),
        headline: v.optional(v.string()),
        rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(500),
          ),
        ),
        description: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
