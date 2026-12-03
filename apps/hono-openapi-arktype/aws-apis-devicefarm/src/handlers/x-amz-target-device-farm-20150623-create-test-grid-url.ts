import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  CreateTestGridUrlResultSchema,
  CreateTestGridUrlRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623CreateTestGridUrlHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl',
  describeRoute({
    operationId: 'CreateTestGridUrl',
    description:
      'Creates a signed, short-term URL that can be passed to a Selenium <code>RemoteWebDriver</code> constructor.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateTestGridUrlResultSchema) } },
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
      'x-amz-target': "'DeviceFarm_20150623.CreateTestGridUrl'",
    }),
  ),
  validator('json', CreateTestGridUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
