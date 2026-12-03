import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(MaxNumberOfConfigurationRecordersExceededExceptionSchema),
          },
        },
      },
      '481': {
        description: 'InvalidConfigurationRecorderNameException',
        content: {
          'application/json': { schema: resolver(InvalidConfigurationRecorderNameExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRecordingGroupException',
        content: { 'application/json': { schema: resolver(InvalidRecordingGroupExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.PutConfigurationRecorder'),
    }),
  ),
  validator('json', PutConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
