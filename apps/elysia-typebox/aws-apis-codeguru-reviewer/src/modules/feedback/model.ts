import { t, type UnwrapSchema } from 'elysia'
import { ReactionSchema } from '../../components/schemas'

export const FeedbackModel = {
  ListRecommendationFeedbackParams: t.Object({
    CodeReviewArn: t.String({
      pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
      minLength: 1,
      maxLength: 1600,
    }),
  }),
  ListRecommendationFeedbackQuery: t.Object({
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    UserIds: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 256 }), { minItems: 1, maxItems: 100 }),
    ),
    RecommendationIds: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 64 }), { minItems: 1, maxItems: 100 }),
    ),
  }),
  ListRecommendationFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRecommendationFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRecommendationFeedbackBody: t.Object({
    CodeReviewArn: t.String({
      pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
      minLength: 1,
      maxLength: 1600,
      description:
        'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
    }),
    RecommendationId: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
    }),
    Reactions: t.Array(ReactionSchema, {
      minItems: 0,
      maxItems: 1,
      description:
        'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
    }),
  }),
} as const

export type FeedbackModel = {
  [k in keyof typeof FeedbackModel]: UnwrapSchema<(typeof FeedbackModel)[k]>
}
