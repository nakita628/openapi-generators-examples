import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
        Action: v.literal('UntagResource'),
        Version: v.literal('2010-03-31'),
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
      v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-03-31') }),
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
