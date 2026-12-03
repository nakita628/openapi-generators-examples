import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  FilterPolicyLimitExceededExceptionSchema,
} from '../components'

export const actionSetSubscriptionAttributesHandler = new Hono()
  .get(
    '/#Action=SetSubscriptionAttributes',
    describeRoute({
      operationId: 'GET_SetSubscriptionAttributes',
      description:
        'Allows a subscription owner to set an attribute of the subscription to a new value.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'FilterPolicyLimitExceededException',
          content: { 'text/xml': { schema: resolver(FilterPolicyLimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        SubscriptionArn: 'string',
        AttributeName: 'string',
        'AttributeValue?': 'string',
        Action: "'SetSubscriptionAttributes'",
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
    '/#Action=SetSubscriptionAttributes',
    describeRoute({
      operationId: 'POST_SetSubscriptionAttributes',
      description:
        'Allows a subscription owner to set an attribute of the subscription to a new value.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'FilterPolicyLimitExceededException',
          content: { 'text/xml': { schema: resolver(FilterPolicyLimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'SetSubscriptionAttributes'", Version: "'2010-03-31'" })),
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
