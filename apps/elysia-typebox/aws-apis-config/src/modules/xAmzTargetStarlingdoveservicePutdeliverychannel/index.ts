import { Elysia, t } from 'elysia'
import {
  ChannelNameSchema,
  ConfigSnapshotDeliveryPropertiesSchema,
  DeliveryChannelSchema,
  InsufficientDeliveryPolicyExceptionSchema,
  InvalidDeliveryChannelNameExceptionSchema,
  InvalidS3KeyPrefixExceptionSchema,
  InvalidS3KmsKeyArnExceptionSchema,
  InvalidSNSTopicARNExceptionSchema,
  MaxNumberOfDeliveryChannelsExceededExceptionSchema,
  MaximumExecutionFrequencySchema,
  NoAvailableConfigurationRecorderExceptionSchema,
  NoSuchBucketExceptionSchema,
  PutDeliveryChannelRequestSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutdeliverychannelModel } from './model'

export const xAmzTargetStarlingdoveservicePutdeliverychannel = new Elysia()
  .model({
    ChannelName: ChannelNameSchema,
    ConfigSnapshotDeliveryProperties: ConfigSnapshotDeliveryPropertiesSchema,
    DeliveryChannel: DeliveryChannelSchema,
    InsufficientDeliveryPolicyException: InsufficientDeliveryPolicyExceptionSchema,
    InvalidDeliveryChannelNameException: InvalidDeliveryChannelNameExceptionSchema,
    InvalidS3KeyPrefixException: InvalidS3KeyPrefixExceptionSchema,
    InvalidS3KmsKeyArnException: InvalidS3KmsKeyArnExceptionSchema,
    InvalidSNSTopicARNException: InvalidSNSTopicARNExceptionSchema,
    MaxNumberOfDeliveryChannelsExceededException:
      MaxNumberOfDeliveryChannelsExceededExceptionSchema,
    MaximumExecutionFrequency: MaximumExecutionFrequencySchema,
    NoAvailableConfigurationRecorderException: NoAvailableConfigurationRecorderExceptionSchema,
    NoSuchBucketException: NoSuchBucketExceptionSchema,
    PutDeliveryChannelRequest: PutDeliveryChannelRequestSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutDeliveryChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveservicePutdeliverychannelModel.PutDeliveryChannelHeaders,
    body: 'PutDeliveryChannelRequest',
    response: {
      200: t.Void(),
      480: 'MaxNumberOfDeliveryChannelsExceededException',
      481: 'NoAvailableConfigurationRecorderException',
      482: 'InvalidDeliveryChannelNameException',
      483: 'NoSuchBucketException',
      484: 'InvalidS3KeyPrefixException',
      485: 'InvalidS3KmsKeyArnException',
      486: 'InvalidSNSTopicARNException',
      487: 'InsufficientDeliveryPolicyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a delivery channel object to deliver configuration information to an Amazon S3 bucket and Amazon SNS topic.</p> <p>Before you can create a delivery channel, you must create a configuration recorder.</p> <p>You can use this action to change the Amazon S3 bucket or an Amazon SNS topic of the existing delivery channel. To change the Amazon S3 bucket or an Amazon SNS topic, call this action and specify the changed values for the S3 bucket and the SNS topic. If you specify a different value for either the S3 bucket or the SNS topic, this action will keep the existing value for the parameter that is not changed.</p> <note> <p>You can have only one delivery channel per region in your account.</p> </note>',
      operationId: 'PutDeliveryChannel',
    },
  })
