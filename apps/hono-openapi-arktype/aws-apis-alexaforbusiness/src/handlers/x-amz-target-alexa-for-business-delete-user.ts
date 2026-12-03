import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteUserResponseSchema,
  DeleteUserRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteUser',
  describeRoute({
    operationId: 'DeleteUser',
    description: 'Deletes a specified user by user ARN and enrollment ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteUserResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': "'AlexaForBusiness.DeleteUser'",
    }),
  ),
  validator('json', DeleteUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
