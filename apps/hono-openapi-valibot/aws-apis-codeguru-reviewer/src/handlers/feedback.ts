import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeRecommendationFeedbackResponseSchema,
  ListRecommendationFeedbackResponseSchema,
  UserIdSchema,
  RecommendationIdSchema,
  PutRecommendationFeedbackResponseSchema,
  ReactionSchema,
} from '../components'

export const feedbackHandler = new Hono()
  .get(
    '/feedback/:CodeReviewArn#RecommendationId',
    describeRoute({
      operationId: 'DescribeRecommendationFeedback',
      description: 'Describes the customer feedback for a CodeGuru Reviewer recommendation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeRecommendationFeedbackResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
      'query',
      v.object({
        RecommendationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        UserId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'ListRecommendationFeedback',
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RecommendationFeedbackSummary.html">RecommendationFeedbackSummary</a> objects that contain customer recommendation feedback for all CodeGuru Reviewer users.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListRecommendationFeedbackResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'PutRecommendationFeedback',
      description:
        'Stores customer feedback for a CodeGuru Reviewer recommendation. When this API is called again with different reactions the previous feedback is overwritten.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutRecommendationFeedbackResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
