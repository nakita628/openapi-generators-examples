import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  CreationLimitExceededExceptionSchema,
  DuplicateRecordExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  NotFoundExceptionSchema,
  CreateSubscriberResponseSchema,
  CreateSubscriberRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayCreateSubscriberHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
  describeRoute({
    operationId: 'CreateSubscriber',
    description:
      'Creates a subscriber. You must create the associated budget and notification before you create the subscriber.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSubscriberResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'CreationLimitExceededException',
        content: { 'application/json': { schema: resolver(CreationLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'DuplicateRecordException',
        content: { 'application/json': { schema: resolver(DuplicateRecordExceptionSchema) } },
      },
      '484': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': "'AWSBudgetServiceGateway.CreateSubscriber'",
    }),
  ),
  validator('json', CreateSubscriberRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
