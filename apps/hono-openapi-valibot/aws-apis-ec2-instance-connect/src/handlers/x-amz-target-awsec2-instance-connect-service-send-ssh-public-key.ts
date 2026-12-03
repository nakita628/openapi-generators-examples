import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(SendSSHPublicKeyResponseSchema) } },
      },
      '480': {
        description: 'AuthException',
        content: { 'application/json': { schema: resolver(AuthExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgsException',
        content: { 'application/json': { schema: resolver(InvalidArgsExceptionSchema) } },
      },
      '482': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'EC2InstanceNotFoundException',
        content: { 'application/json': { schema: resolver(EC2InstanceNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'EC2InstanceStateInvalidException',
        content: {
          'application/json': { schema: resolver(EC2InstanceStateInvalidExceptionSchema) },
        },
      },
      '486': {
        description: 'EC2InstanceUnavailableException',
        content: {
          'application/json': { schema: resolver(EC2InstanceUnavailableExceptionSchema) },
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
      'x-amz-target': v.literal('AWSEC2InstanceConnectService.SendSSHPublicKey'),
    }),
  ),
  validator('json', SendSSHPublicKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
