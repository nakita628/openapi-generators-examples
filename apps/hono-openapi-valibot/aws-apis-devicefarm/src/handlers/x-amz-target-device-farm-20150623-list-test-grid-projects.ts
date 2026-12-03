import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResult: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('DeviceFarm_20150623.ListTestGridProjects'),
    }),
  ),
  validator('json', ListTestGridProjectsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
