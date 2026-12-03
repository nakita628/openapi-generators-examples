import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  CreateTopicResponseSchema,
  AttributeValueSchema,
  TagSchema,
  TopicLimitExceededExceptionSchema,
  InvalidSecurityExceptionSchema,
  TagLimitExceededExceptionSchema,
  StaleTagExceptionSchema,
  TagPolicyExceptionSchema,
  ConcurrentAccessExceptionSchema,
} from '../components'

export const actionCreateTopicHandler = new Hono()
  .get(
    '/#Action=CreateTopic',
    describeRoute({
      operationId: 'GET_CreateTopic',
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTopicResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'TopicLimitExceededException',
          content: { 'text/xml': { schema: resolver(TopicLimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
        '485': {
          description: 'TagLimitExceededException',
          content: { 'text/xml': { schema: resolver(TagLimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'StaleTagException',
          content: { 'text/xml': { schema: resolver(StaleTagExceptionSchema) } },
        },
        '487': {
          description: 'TagPolicyException',
          content: { 'text/xml': { schema: resolver(TagPolicyExceptionSchema) } },
        },
        '488': {
          description: 'ConcurrentAccessException',
          content: { 'text/xml': { schema: resolver(ConcurrentAccessExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Name: z.string(),
        Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema),
          )
          .exactOptional(),
        DataProtectionPolicy: z.string().exactOptional(),
        Action: z.literal('CreateTopic'),
        Version: z.literal('2010-03-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateTopic',
    describeRoute({
      operationId: 'POST_CreateTopic',
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTopicResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'TopicLimitExceededException',
          content: { 'text/xml': { schema: resolver(TopicLimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
        '485': {
          description: 'TagLimitExceededException',
          content: { 'text/xml': { schema: resolver(TagLimitExceededExceptionSchema) } },
        },
        '486': {
          description: 'StaleTagException',
          content: { 'text/xml': { schema: resolver(StaleTagExceptionSchema) } },
        },
        '487': {
          description: 'TagPolicyException',
          content: { 'text/xml': { schema: resolver(TagPolicyExceptionSchema) } },
        },
        '488': {
          description: 'ConcurrentAccessException',
          content: { 'text/xml': { schema: resolver(ConcurrentAccessExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateTopic'), Version: z.literal('2010-03-31') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
