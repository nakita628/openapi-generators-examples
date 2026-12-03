import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConfigurationRecorderExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.StopConfigurationRecorder'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopConfigurationRecorderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
