import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  CreateTestGridProjectResultSchema,
  CreateTestGridProjectRequestSchema,
  InternalServiceExceptionSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623CreateTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject',
  describeRoute({
    operationId: 'CreateTestGridProject',
    description:
      'Creates a Selenium testing project. Projects are used to track <a>TestGridSession</a> instances.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateTestGridProjectResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': z.literal('DeviceFarm_20150623.CreateTestGridProject'),
    }),
  ),
  validator('json', CreateTestGridProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
