import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NoSuchConfigurationRecorderExceptionSchema,
  StartConfigurationRecorderRequestSchema,
  NoAvailableDeliveryChannelExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceStartConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
  describeRoute({
    operationId: 'StartConfigurationRecorder',
    description:
      '<p>Starts recording configurations of the Amazon Web Services resources you have selected to record in your Amazon Web Services account.</p> <p>You must have created at least one delivery channel to successfully start the configuration recorder.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationRecorderExceptionSchema) },
        },
      },
      '481': {
        description: 'NoAvailableDeliveryChannelException',
        content: {
          'application/json': { schema: resolver(NoAvailableDeliveryChannelExceptionSchema) },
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
      'x-amz-target': "'StarlingDoveService.StartConfigurationRecorder'",
    }),
  ),
  validator('json', StartConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
