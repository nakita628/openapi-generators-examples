import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEC2InstanceConnectService.SendSSHPublicKey'),
    }),
  ),
  validator('json', SendSSHPublicKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
