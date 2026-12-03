import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  DeleteResourceConfigRequestSchema,
  NoRunningConfigurationRecorderExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteResourceConfig',
  describeRoute({
    operationId: 'DeleteResourceConfig',
    description:
      'Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'NoRunningConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoRunningConfigurationRecorderExceptionSchema) },
        },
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
      'x-amz-target': z.literal('StarlingDoveService.DeleteResourceConfig'),
    }),
  ),
  validator('json', DeleteResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
