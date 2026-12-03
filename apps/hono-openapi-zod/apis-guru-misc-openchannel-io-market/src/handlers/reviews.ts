import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
        appId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        ),
        description: z.string(),
        type: z.string().exactOptional(),
        mustOwnApp: z.stringbool().exactOptional(),
        autoApprove: z.stringbool().exactOptional(),
        customData: z.string().exactOptional(),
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
    validator('param', z.object({ reviewId: z.string() })),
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
    validator('param', z.object({ reviewId: z.string() })),
    validator(
      'query',
      z.object({
        userId: z.string(),
        userAccountId: z.string(),
        headline: z.string(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        ),
        description: z.string(),
        customData: z.string().exactOptional(),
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
    validator('param', z.object({ reviewId: z.string() })),
    validator('query', z.object({ userId: z.string(), userAccountId: z.string().exactOptional() })),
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
    validator('param', z.object({ reviewId: z.string() })),
    validator(
      'query',
      z.object({
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string().exactOptional(),
        rating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
