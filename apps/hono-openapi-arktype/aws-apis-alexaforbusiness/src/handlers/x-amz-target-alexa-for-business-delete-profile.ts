import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteProfileResponseSchema,
  DeleteProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteProfile',
  describeRoute({
    operationId: 'DeleteProfile',
    description: 'Deletes a room profile by the profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteProfileResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.DeleteProfile'",
    }),
  ),
  validator('json', DeleteProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
