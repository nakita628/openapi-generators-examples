import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  ListDevicePoolsResultSchema,
  ListDevicePoolsRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListDevicePoolsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListDevicePools',
  describeRoute({
    operationId: 'ListDevicePools',
    description: 'Gets information about device pools.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDevicePoolsResultSchema) } },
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
  validator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'DeviceFarm_20150623.ListDevicePools'",
    }),
  ),
  validator('json', ListDevicePoolsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
