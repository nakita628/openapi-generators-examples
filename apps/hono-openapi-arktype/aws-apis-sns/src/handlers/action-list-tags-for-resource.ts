import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  AuthorizationErrorExceptionSchema,
  TagPolicyExceptionSchema,
  ConcurrentAccessExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListTagsForResourceResponseSchema,
} from '../components'

export const actionListTagsForResourceHandler = new Hono()
  .get(
    '/#Action=ListTagsForResource',
    describeRoute({
      operationId: 'GET_ListTagsForResource',
      description:
        'List all tags added to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TagPolicyException',
          content: { 'text/xml': { schema: resolver(TagPolicyExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentAccessException',
          content: { 'text/xml': { schema: resolver(ConcurrentAccessExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ResourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        Action: "'ListTagsForResource'",
        Version: "'2010-03-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListTagsForResource',
    describeRoute({
      operationId: 'POST_ListTagsForResource',
      description:
        'List all tags added to the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon Simple Notification Service Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TagPolicyException',
          content: { 'text/xml': { schema: resolver(TagPolicyExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentAccessException',
          content: { 'text/xml': { schema: resolver(ConcurrentAccessExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ListTagsForResource'", Version: "'2010-03-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
