import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.DeleteUser'),
    }),
  ),
  validator('json', DeleteUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
