import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRoleExceptionSchema,
  PutConfigurationRecorderRequestSchema,
  MaxNumberOfConfigurationRecordersExceededExceptionSchema,
  InvalidConfigurationRecorderNameExceptionSchema,
  InvalidRecordingGroupExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(MaxNumberOfConfigurationRecordersExceededExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'InvalidConfigurationRecorderNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConfigurationRecorderNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRoleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRoleExceptionSchema)) },
        },
      },
      '483': {
        description: 'InvalidRecordingGroupException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRecordingGroupExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('StarlingDoveService.PutConfigurationRecorder'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutConfigurationRecorderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
