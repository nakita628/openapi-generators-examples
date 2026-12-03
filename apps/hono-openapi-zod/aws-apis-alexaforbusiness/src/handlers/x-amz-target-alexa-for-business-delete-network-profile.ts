import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.DeleteNetworkProfile'),
    }),
  ),
  validator('json', DeleteNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
