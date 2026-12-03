import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.UpdateProfile'),
    }),
  ),
  validator('json', UpdateProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
