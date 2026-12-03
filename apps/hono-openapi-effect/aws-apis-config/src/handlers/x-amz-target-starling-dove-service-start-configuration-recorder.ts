import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConfigurationRecorderExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NoAvailableDeliveryChannelException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoAvailableDeliveryChannelExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.StartConfigurationRecorder'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartConfigurationRecorderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
