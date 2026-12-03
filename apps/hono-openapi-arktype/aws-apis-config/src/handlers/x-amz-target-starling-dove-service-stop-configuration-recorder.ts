import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NoSuchConfigurationRecorderExceptionSchema,
  StopConfigurationRecorderRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceStopConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder',
  describeRoute({
    operationId: 'StopConfigurationRecorder',
    description:
      'Stops recording configurations of the Amazon Web Services resources you have selected to record in your Amazon Web Services account.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationRecorderExceptionSchema) },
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
      'x-amz-target': "'StarlingDoveService.StopConfigurationRecorder'",
    }),
  ),
  validator('json', StopConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
