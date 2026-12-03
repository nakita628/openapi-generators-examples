import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnauthorizedClientExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  TagSchema,
  ConflictExceptionSchema,
  CreateAppInstanceUserResponseSchema,
  DescribeAppInstanceUserResponseSchema,
  UpdateAppInstanceUserResponseSchema,
} from '../components'

export const appInstanceUsersHandler = new Hono()
  .post(
    '/app-instance-users',
    describeRoute({
      operationId: 'CreateAppInstanceUser',
      description:
        'Creates a user under an Amazon Chime <code>AppInstance</code>. The request consists of a unique <code>appInstanceUserId</code> and <code>Name</code> for that user.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateAppInstanceUserResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        AppInstanceArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe('The ARN of the <code>AppInstance</code> request.'),
        AppInstanceUserId: type('string')
          .and(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The user ID of the <code>AppInstance</code>.'),
        Name: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe("The user's name."),
        'Metadata?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe("The request's metadata. Limited to a 1KB string in UTF-8."),
        ClientRequestToken: type('string')
          .and(/[-_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The token assigned to the user requesting an <code>AppInstance</code>.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Tags assigned to the <code>AppInstanceUser</code>.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instance-users/:appInstanceUserArn',
    describeRoute({
      operationId: 'DescribeAppInstanceUser',
      description: 'Returns the full details of an <code>AppInstanceUser</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAppInstanceUserResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        appInstanceUserArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  .put(
    '/app-instance-users/:appInstanceUserArn',
    describeRoute({
      operationId: 'UpdateAppInstanceUser',
      description:
        'Updates the details of an <code>AppInstanceUser</code>. You can update names and metadata.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateAppInstanceUserResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        appInstanceUserArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
    validator(
      'json',
      type({
        Name: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the <code>AppInstanceUser</code>.'),
        'Metadata?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The metadata of the <code>AppInstanceUser</code>.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app-instance-users/:appInstanceUserArn',
    describeRoute({
      operationId: 'DeleteAppInstanceUser',
      description: 'Deletes an <code>AppInstanceUser</code>.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        appInstanceUserArn: type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
