import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UserIdSchema, RecommendationIdSchema, ReactionSchema } from '../components'

export const feedbackHandler = new Hono()
  .get(
    '/feedback/:CodeReviewArn#RecommendationId',
    tbValidator(
      'param',
      Type.Object({
        CodeReviewArn: Type.String({
          pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
          minLength: 1,
          maxLength: 1600,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        RecommendationId: Type.String({ minLength: 1, maxLength: 64 }),
        UserId: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feedback/:CodeReviewArn/RecommendationFeedback',
    tbValidator(
      'param',
      Type.Object({
        CodeReviewArn: Type.String({
          pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
          minLength: 1,
          maxLength: 1600,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        UserIds: Type.Optional(Type.Array(UserIdSchema, { minItems: 1, maxItems: 100 })),
        RecommendationIds: Type.Optional(
          Type.Array(RecommendationIdSchema, { minItems: 1, maxItems: 100 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feedback',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        CodeReviewArn: Type.String({
          pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
          minLength: 1,
          maxLength: 1600,
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        }),
        RecommendationId: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
        }),
        Reactions: Type.Array(ReactionSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
