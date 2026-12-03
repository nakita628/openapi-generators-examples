import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteNetworkProfileResponseSchema,
  DeleteNetworkProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
  describeRoute({
    operationId: 'DeleteNetworkProfile',
    description: 'Deletes a network profile by the network profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteNetworkProfileResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AlexaForBusiness.DeleteNetworkProfile'),
    }),
  ),
  validator('json', DeleteNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
