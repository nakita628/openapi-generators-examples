import { Elysia } from 'elysia'
import {
  AutoScalingGroupProviderSchema,
  CapacityProviderSchema,
  CapacityProviderStatusSchema,
  CapacityProviderUpdateStatusSchema,
  ClientExceptionSchema,
  CreateCapacityProviderRequestSchema,
  CreateCapacityProviderResponseSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ManagedScalingSchema,
  ManagedScalingInstanceWarmupPeriodSchema,
  ManagedScalingStatusSchema,
  ManagedScalingStepSizeSchema,
  ManagedScalingTargetCapacitySchema,
  ManagedTerminationProtectionSchema,
  ServerExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  UpdateInProgressExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113CreatecapacityproviderModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Createcapacityprovider = new Elysia()
  .model({
    AutoScalingGroupProvider: AutoScalingGroupProviderSchema,
    CapacityProvider: CapacityProviderSchema,
    CapacityProviderStatus: CapacityProviderStatusSchema,
    CapacityProviderUpdateStatus: CapacityProviderUpdateStatusSchema,
    ClientException: ClientExceptionSchema,
    CreateCapacityProviderRequest: CreateCapacityProviderRequestSchema,
    CreateCapacityProviderResponse: CreateCapacityProviderResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ManagedScaling: ManagedScalingSchema,
    ManagedScalingInstanceWarmupPeriod: ManagedScalingInstanceWarmupPeriodSchema,
    ManagedScalingStatus: ManagedScalingStatusSchema,
    ManagedScalingStepSize: ManagedScalingStepSizeSchema,
    ManagedScalingTargetCapacity: ManagedScalingTargetCapacitySchema,
    ManagedTerminationProtection: ManagedTerminationProtectionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    UpdateInProgressException: UpdateInProgressExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateCapacityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113CreatecapacityproviderModel.CreateCapacityProviderHeaders,
      body: 'CreateCapacityProviderRequest',
      response: {
        200: 'CreateCapacityProviderResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
        483: 'LimitExceededException',
        484: 'UpdateInProgressException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a new capacity provider. Capacity providers are associated with an Amazon ECS cluster and are used in capacity provider strategies to facilitate cluster auto scaling.</p> <p>Only capacity providers that use an Auto Scaling group can be created. Amazon ECS tasks on Fargate use the <code>FARGATE</code> and <code>FARGATE_SPOT</code> capacity providers. These providers are available to all accounts in the Amazon Web Services Regions that Fargate supports.</p>',
        operationId: 'CreateCapacityProvider',
      },
    },
  )
