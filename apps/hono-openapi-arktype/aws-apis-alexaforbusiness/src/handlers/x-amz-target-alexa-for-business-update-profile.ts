import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  NameInUseExceptionSchema,
  UpdateProfileResponseSchema,
  UpdateProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateProfile',
  describeRoute({
    operationId: 'UpdateProfile',
    description: 'Updates an existing room profile by room profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProfileResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'NameInUseException',
        content: { 'application/json': { schema: resolver(NameInUseExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.UpdateProfile'",
    }),
  ),
  validator('json', UpdateProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
