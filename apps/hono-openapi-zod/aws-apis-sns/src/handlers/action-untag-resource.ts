import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  AuthorizationErrorExceptionSchema,
  TagLimitExceededExceptionSchema,
  StaleTagExceptionSchema,
  TagPolicyExceptionSchema,
  ConcurrentAccessExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
} from '../components'

export const actionUntagResourceHandler = new Hono()
  .get(
    '/#Action=UntagResource',
    describeRoute({
      operationId: 'GET_UntagResource',
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UntagResourceResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TagLimitExceededException',
          content: { 'text/xml': { schema: resolver(TagLimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'StaleTagException',
          content: { 'text/xml': { schema: resolver(StaleTagExceptionSchema) } },
        },
        '483': {
          description: 'TagPolicyException',
          content: { 'text/xml': { schema: resolver(TagPolicyExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '486': {
          description: 'ConcurrentAccessException',
          content: { 'text/xml': { schema: resolver(ConcurrentAccessExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ResourceArn: z.string().min(1).max(1011),
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
        Action: z.literal('UntagResource'),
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
    '/#Action=UntagResource',
    describeRoute({
      operationId: 'POST_UntagResource',
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UntagResourceResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TagLimitExceededException',
          content: { 'text/xml': { schema: resolver(TagLimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'StaleTagException',
          content: { 'text/xml': { schema: resolver(StaleTagExceptionSchema) } },
        },
        '483': {
          description: 'TagPolicyException',
          content: { 'text/xml': { schema: resolver(TagPolicyExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '485': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '486': {
          description: 'ConcurrentAccessException',
          content: { 'text/xml': { schema: resolver(ConcurrentAccessExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('UntagResource'), Version: z.literal('2010-03-31') }),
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
