import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  DeleteRetentionConfigurationRequestSchema,
  NoSuchRetentionConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
  describeRoute({
    operationId: 'DeleteRetentionConfiguration',
    description: 'Deletes the retention configuration.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'NoSuchRetentionConfigurationException',
        content: {
          'application/json': { schema: resolver(NoSuchRetentionConfigurationExceptionSchema) },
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
      'x-amz-target': z.literal('StarlingDoveService.DeleteRetentionConfiguration'),
    }),
  ),
  validator('json', DeleteRetentionConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
