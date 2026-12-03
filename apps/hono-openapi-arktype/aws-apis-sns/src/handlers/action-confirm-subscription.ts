import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  ConfirmSubscriptionResponseSchema,
  SubscriptionLimitExceededExceptionSchema,
  FilterPolicyLimitExceededExceptionSchema,
} from '../components'

export const actionConfirmSubscriptionHandler = new Hono()
  .get(
    '/#Action=ConfirmSubscription',
    describeRoute({
      operationId: 'GET_ConfirmSubscription',
      description:
        'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfirmSubscriptionResponseSchema) } },
        },
        '480': {
          description: 'SubscriptionLimitExceededException',
          content: { 'text/xml': { schema: resolver(SubscriptionLimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '485': {
          description: 'FilterPolicyLimitExceededException',
          content: { 'text/xml': { schema: resolver(FilterPolicyLimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        TopicArn: 'string',
        Token: 'string',
        'AuthenticateOnUnsubscribe?': 'string',
        Action: "'ConfirmSubscription'",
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
    '/#Action=ConfirmSubscription',
    describeRoute({
      operationId: 'POST_ConfirmSubscription',
      description:
        'Verifies an endpoint owner\'s intent to receive messages by validating the token sent to the endpoint by an earlier <code>Subscribe</code> action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the <code>AuthenticateOnUnsubscribe</code> flag is set to "true".',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfirmSubscriptionResponseSchema) } },
        },
        '480': {
          description: 'SubscriptionLimitExceededException',
          content: { 'text/xml': { schema: resolver(SubscriptionLimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '485': {
          description: 'FilterPolicyLimitExceededException',
          content: { 'text/xml': { schema: resolver(FilterPolicyLimitExceededExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ConfirmSubscription'", Version: "'2010-03-31'" })),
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
