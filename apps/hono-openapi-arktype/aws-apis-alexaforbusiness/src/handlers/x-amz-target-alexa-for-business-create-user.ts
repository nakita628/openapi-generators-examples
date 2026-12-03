import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CreateUserResponseSchema,
  CreateUserRequestSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateUser',
  describeRoute({
    operationId: 'CreateUser',
    description: 'Creates a user.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateUserResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'AlexaForBusiness.CreateUser'",
    }),
  ),
  validator('json', CreateUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
