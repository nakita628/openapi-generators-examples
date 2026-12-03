import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ResourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        TagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
        ),
        Action: "'UntagResource'",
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
    validator('query', type({ Action: "'UntagResource'", Version: "'2010-03-31'" })),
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
