import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.GetDevice'),
    }),
  ),
  validator('json', GetDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
