import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoAvailableConfigurationRecorderExceptionSchema,
  PutDeliveryChannelRequestSchema,
  MaxNumberOfDeliveryChannelsExceededExceptionSchema,
  InvalidDeliveryChannelNameExceptionSchema,
  NoSuchBucketExceptionSchema,
  InvalidS3KeyPrefixExceptionSchema,
  InvalidS3KmsKeyArnExceptionSchema,
  InvalidSNSTopicARNExceptionSchema,
  InsufficientDeliveryPolicyExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutDeliveryChannelHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutDeliveryChannel',
  describeRoute({
    operationId: 'PutDeliveryChannel',
    description:
      '<p>Creates a delivery channel object to deliver configuration information to an Amazon S3 bucket and Amazon SNS topic.</p> <p>Before you can create a delivery channel, you must create a configuration recorder.</p> <p>You can use this action to change the Amazon S3 bucket or an Amazon SNS topic of the existing delivery channel. To change the Amazon S3 bucket or an Amazon SNS topic, call this action and specify the changed values for the S3 bucket and the SNS topic. If you specify a different value for either the S3 bucket or the SNS topic, this action will keep the existing value for the parameter that is not changed.</p> <note> <p>You can have only one delivery channel per region in your account.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'MaxNumberOfDeliveryChannelsExceededException',
        content: {
          'application/json': {
            schema: resolver(MaxNumberOfDeliveryChannelsExceededExceptionSchema),
          },
        },
      },
      '481': {
        description: 'NoAvailableConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoAvailableConfigurationRecorderExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidDeliveryChannelNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeliveryChannelNameExceptionSchema) },
        },
      },
      '483': {
        description: 'NoSuchBucketException',
        content: { 'application/json': { schema: resolver(NoSuchBucketExceptionSchema) } },
      },
      '484': {
        description: 'InvalidS3KeyPrefixException',
        content: { 'application/json': { schema: resolver(InvalidS3KeyPrefixExceptionSchema) } },
      },
      '485': {
        description: 'InvalidS3KmsKeyArnException',
        content: { 'application/json': { schema: resolver(InvalidS3KmsKeyArnExceptionSchema) } },
      },
      '486': {
        description: 'InvalidSNSTopicARNException',
        content: { 'application/json': { schema: resolver(InvalidSNSTopicARNExceptionSchema) } },
      },
      '487': {
        description: 'InsufficientDeliveryPolicyException',
        content: {
          'application/json': { schema: resolver(InsufficientDeliveryPolicyExceptionSchema) },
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
      'x-amz-target': z.literal('StarlingDoveService.PutDeliveryChannel'),
    }),
  ),
  validator('json', PutDeliveryChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
