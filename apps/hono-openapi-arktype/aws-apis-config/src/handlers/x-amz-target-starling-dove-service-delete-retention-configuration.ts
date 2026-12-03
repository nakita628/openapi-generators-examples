import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteRetentionConfiguration'",
    }),
  ),
  validator('json', DeleteRetentionConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
