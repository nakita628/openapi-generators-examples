import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRoleExceptionSchema,
  PutConfigurationRecorderRequestSchema,
  MaxNumberOfConfigurationRecordersExceededExceptionSchema,
  InvalidConfigurationRecorderNameExceptionSchema,
  InvalidRecordingGroupExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder',
  describeRoute({
    operationId: 'PutConfigurationRecorder',
    description:
      '<p>Creates a new configuration recorder to record the selected resource configurations.</p> <p>You can use this action to change the role <code>roleARN</code> or the <code>recordingGroup</code> of an existing recorder. To change the role, call the action on the existing configuration recorder and specify a role.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account.</p> <p>If <code>ConfigurationRecorder</code> does not have the <b>recordingGroup</b> parameter specified, the default is to record all supported resource types.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'MaxNumberOfConfigurationRecordersExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaxNumberOfConfigurationRecordersExceededExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'InvalidConfigurationRecorderNameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidConfigurationRecorderNameExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'InvalidRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRoleExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRecordingGroupException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRecordingGroupExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.PutConfigurationRecorder'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutConfigurationRecorderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
