import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            schema: resolver(
              toStandardSchemaV1(MaxNumberOfDeliveryChannelsExceededExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'NoAvailableConfigurationRecorderException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoAvailableConfigurationRecorderExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidDeliveryChannelNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeliveryChannelNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoSuchBucketException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NoSuchBucketExceptionSchema)) },
        },
      },
      '484': {
        description: 'InvalidS3KeyPrefixException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidS3KeyPrefixExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidS3KmsKeyArnException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidS3KmsKeyArnExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidSNSTopicARNException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSNSTopicARNExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InsufficientDeliveryPolicyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InsufficientDeliveryPolicyExceptionSchema)),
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
        'x-amz-target': Type.Literal('StarlingDoveService.PutDeliveryChannel'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutDeliveryChannelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
