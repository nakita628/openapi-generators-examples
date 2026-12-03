import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  GetTestGridProjectResultSchema,
  GetTestGridProjectRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623GetTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject',
  describeRoute({
    operationId: 'GetTestGridProject',
    description: 'Retrieves information about a Selenium testing project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTestGridProjectResultSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'DeviceFarm_20150623.GetTestGridProject'",
    }),
  ),
  validator('json', GetTestGridProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
