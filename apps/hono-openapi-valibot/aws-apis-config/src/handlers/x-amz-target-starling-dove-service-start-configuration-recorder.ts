import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.StartConfigurationRecorder'),
    }),
  ),
  validator('json', StartConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
