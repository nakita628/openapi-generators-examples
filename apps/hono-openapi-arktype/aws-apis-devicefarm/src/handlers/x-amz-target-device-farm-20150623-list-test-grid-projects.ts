import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResult?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'DeviceFarm_20150623.ListTestGridProjects'",
    }),
  ),
  validator('json', ListTestGridProjectsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
