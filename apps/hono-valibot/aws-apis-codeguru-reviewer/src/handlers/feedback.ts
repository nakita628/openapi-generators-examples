import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserIdSchema, RecommendationIdSchema, ReactionSchema } from '../components'

export const feedbackHandler = new Hono()
  .get(
    '/feedback/:CodeReviewArn#RecommendationId',
    sValidator(
      'param',
      v.object({
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        RecommendationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        UserId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feedback/:CodeReviewArn/RecommendationFeedback',
    sValidator(
      'param',
      v.object({
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          NextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          UserIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserIdSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
          RecommendationIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RecommendationIdSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feedback',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        CodeReviewArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
          ),
        ),
        RecommendationId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
          ),
        ),
        Reactions: v.pipe(
          v.pipe(v.array(ReactionSchema), v.minLength(0), v.maxLength(1)),
          v.description(
            'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
