import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  ListInstanceProfilesResultSchema,
  ListInstanceProfilesRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListInstanceProfilesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles',
  describeRoute({
    operationId: 'ListInstanceProfiles',
    description: 'Returns information about all the instance profiles in an AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInstanceProfilesResultSchema) } },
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
      'x-amz-target': z.literal('DeviceFarm_20150623.ListInstanceProfiles'),
    }),
  ),
  validator('json', ListInstanceProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
