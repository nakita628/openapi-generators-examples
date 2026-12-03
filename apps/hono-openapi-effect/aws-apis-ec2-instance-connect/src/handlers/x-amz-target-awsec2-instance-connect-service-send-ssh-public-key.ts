import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SendSSHPublicKeyResponseSchema,
  SendSSHPublicKeyRequestSchema,
  AuthExceptionSchema,
  InvalidArgsExceptionSchema,
  ServiceExceptionSchema,
  ThrottlingExceptionSchema,
  EC2InstanceNotFoundExceptionSchema,
  EC2InstanceStateInvalidExceptionSchema,
  EC2InstanceUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetAwsec2InstanceConnectServiceSendSshPublicKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey',
  describeRoute({
    operationId: 'SendSSHPublicKey',
    description:
      'Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key remains for 60 seconds. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Connect-using-EC2-Instance-Connect.html">Connect to your Linux instance using EC2 Instance Connect</a> in the <i>Amazon EC2 User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendSSHPublicKeyResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AuthException',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuthExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidArgsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EC2InstanceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EC2InstanceNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'EC2InstanceStateInvalidException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EC2InstanceStateInvalidExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'EC2InstanceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EC2InstanceUnavailableExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSEC2InstanceConnectService.SendSSHPublicKey'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendSSHPublicKeyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
