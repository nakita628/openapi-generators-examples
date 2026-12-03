import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  GetConnectionStatusResponseSchema,
  GetConnectionStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
  describeRoute({
    operationId: 'GetConnectionStatus',
    description:
      'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetConnectionStatusResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.GetConnectionStatus'),
    }),
  ),
  validator('json', GetConnectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
