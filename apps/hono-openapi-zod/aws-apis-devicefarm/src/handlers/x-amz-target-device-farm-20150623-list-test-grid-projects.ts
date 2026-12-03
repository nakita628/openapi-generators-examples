import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentExceptionSchema,
  InternalServiceExceptionSchema,
  ListTestGridProjectsResultSchema,
  ListTestGridProjectsRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListTestGridProjectsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects',
  describeRoute({
    operationId: 'ListTestGridProjects',
    description: 'Gets a list of all Selenium testing projects in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTestGridProjectsResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('DeviceFarm_20150623.ListTestGridProjects'),
    }),
  ),
  validator('json', ListTestGridProjectsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
