import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteDeliveryChannel'",
    }),
  ),
  validator('json', DeleteDeliveryChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
