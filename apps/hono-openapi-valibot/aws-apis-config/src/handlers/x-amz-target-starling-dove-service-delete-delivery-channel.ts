import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteDeliveryChannelRequestSchema,
  NoSuchDeliveryChannelExceptionSchema,
  LastDeliveryChannelDeleteFailedExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
  describeRoute({
    operationId: 'DeleteDeliveryChannel',
    description:
      '<p>Deletes the delivery channel.</p> <p>Before you can delete the delivery channel, you must stop the configuration recorder by using the <a>StopConfigurationRecorder</a> action.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchDeliveryChannelException',
        content: { 'application/json': { schema: resolver(NoSuchDeliveryChannelExceptionSchema) } },
      },
      '481': {
        description: 'LastDeliveryChannelDeleteFailedException',
        content: {
          'application/json': { schema: resolver(LastDeliveryChannelDeleteFailedExceptionSchema) },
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
      'x-amz-target': v.literal('StarlingDoveService.DeleteDeliveryChannel'),
    }),
  ),
  validator('json', DeleteDeliveryChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
