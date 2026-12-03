import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthExceptionSchema,
  InvalidArgsExceptionSchema,
  ServiceExceptionSchema,
  ThrottlingExceptionSchema,
  EC2InstanceNotFoundExceptionSchema,
  EC2InstanceStateInvalidExceptionSchema,
  EC2InstanceUnavailableExceptionSchema,
  SendSerialConsoleSSHPublicKeyResponseSchema,
  SendSerialConsoleSSHPublicKeyRequestSchema,
  SerialConsoleAccessDisabledExceptionSchema,
  EC2InstanceTypeInvalidExceptionSchema,
  SerialConsoleSessionLimitExceededExceptionSchema,
  SerialConsoleSessionUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetAwsec2InstanceConnectServiceSendSerialConsoleSshPublicKeyHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    describeRoute({
      operationId: 'SendSerialConsoleSSHPublicKey',
      description:
        'Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which gives you 60 seconds to establish a serial console connection to the instance using SSH. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html">EC2 Serial Console</a> in the <i>Amazon EC2 User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SendSerialConsoleSSHPublicKeyResponseSchema) },
          },
        },
        '480': {
          description: 'AuthException',
          content: { 'application/json': { schema: resolver(AuthExceptionSchema) } },
        },
        '481': {
          description: 'SerialConsoleAccessDisabledException',
          content: {
            'application/json': { schema: resolver(SerialConsoleAccessDisabledExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgsException',
          content: { 'application/json': { schema: resolver(InvalidArgsExceptionSchema) } },
        },
        '483': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'EC2InstanceNotFoundException',
          content: { 'application/json': { schema: resolver(EC2InstanceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'EC2InstanceTypeInvalidException',
          content: {
            'application/json': { schema: resolver(EC2InstanceTypeInvalidExceptionSchema) },
          },
        },
        '487': {
          description: 'SerialConsoleSessionLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(SerialConsoleSessionLimitExceededExceptionSchema),
            },
          },
        },
        '488': {
          description: 'SerialConsoleSessionUnavailableException',
          content: {
            'application/json': {
              schema: resolver(SerialConsoleSessionUnavailableExceptionSchema),
            },
          },
        },
        '489': {
          description: 'EC2InstanceStateInvalidException',
          content: {
            'application/json': { schema: resolver(EC2InstanceStateInvalidExceptionSchema) },
          },
        },
        '490': {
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
        'x-amz-target': z.literal('AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'),
      }),
    ),
    validator('json', SendSerialConsoleSSHPublicKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
