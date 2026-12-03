import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.StartConfigurationRecorder'),
    }),
  ),
  validator('json', StartConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
