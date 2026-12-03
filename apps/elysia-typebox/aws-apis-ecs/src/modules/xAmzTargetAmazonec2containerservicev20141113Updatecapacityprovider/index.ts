import { Elysia } from 'elysia'
import {
  AutoScalingGroupProviderSchema,
  AutoScalingGroupProviderUpdateSchema,
  CapacityProviderSchema,
  CapacityProviderStatusSchema,
  CapacityProviderUpdateStatusSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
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
  UpdateCapacityProviderRequestSchema,
  UpdateCapacityProviderResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113UpdatecapacityproviderModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Updatecapacityprovider = new Elysia()
  .model({
    AutoScalingGroupProvider: AutoScalingGroupProviderSchema,
    AutoScalingGroupProviderUpdate: AutoScalingGroupProviderUpdateSchema,
    CapacityProvider: CapacityProviderSchema,
    CapacityProviderStatus: CapacityProviderStatusSchema,
    CapacityProviderUpdateStatus: CapacityProviderUpdateStatusSchema,
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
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
    UpdateCapacityProviderRequest: UpdateCapacityProviderRequestSchema,
    UpdateCapacityProviderResponse: UpdateCapacityProviderResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113UpdatecapacityproviderModel.UpdateCapacityProviderHeaders,
      body: 'UpdateCapacityProviderRequest',
      response: {
        200: 'UpdateCapacityProviderResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description: 'Modifies the parameters for a capacity provider.',
        operationId: 'UpdateCapacityProvider',
      },
    },
  )
