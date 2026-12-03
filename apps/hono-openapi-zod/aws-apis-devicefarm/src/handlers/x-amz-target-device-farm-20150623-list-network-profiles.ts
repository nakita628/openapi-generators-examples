import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  ListNetworkProfilesResultSchema,
  ListNetworkProfilesRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListNetworkProfilesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles',
  describeRoute({
    operationId: 'ListNetworkProfiles',
    description: 'Returns the list of available network profiles.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListNetworkProfilesResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ServiceAccountException',
        content: { 'application/json': { schema: resolver(ServiceAccountExceptionSchema) } },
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
      'x-amz-target': z.literal('DeviceFarm_20150623.ListNetworkProfiles'),
    }),
  ),
  validator('json', ListNetworkProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
