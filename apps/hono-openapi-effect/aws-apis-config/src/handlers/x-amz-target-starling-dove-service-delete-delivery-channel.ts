import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchDeliveryChannelExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LastDeliveryChannelDeleteFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(LastDeliveryChannelDeleteFailedExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteDeliveryChannel'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteDeliveryChannelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
