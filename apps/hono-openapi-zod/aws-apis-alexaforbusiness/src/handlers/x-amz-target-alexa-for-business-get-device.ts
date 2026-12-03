import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  GetDeviceResponseSchema,
  GetDeviceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetDevice',
  describeRoute({
    operationId: 'GetDevice',
    description: 'Gets the details of a device by device ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeviceResponseSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('AlexaForBusiness.GetDevice'),
    }),
  ),
  validator('json', GetDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
