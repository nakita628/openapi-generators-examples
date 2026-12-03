import { Elysia } from 'elysia'
import {
  AutoScalingGroupProviderSchema,
  CapacityProviderSchema,
  CapacityProviderStatusSchema,
  CapacityProviderUpdateStatusSchema,
  ClientExceptionSchema,
  DeleteCapacityProviderRequestSchema,
  DeleteCapacityProviderResponseSchema,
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
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113DeletecapacityproviderModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Deletecapacityprovider = new Elysia()
  .model({
    AutoScalingGroupProvider: AutoScalingGroupProviderSchema,
    CapacityProvider: CapacityProviderSchema,
    CapacityProviderStatus: CapacityProviderStatusSchema,
    CapacityProviderUpdateStatus: CapacityProviderUpdateStatusSchema,
    ClientException: ClientExceptionSchema,
    DeleteCapacityProviderRequest: DeleteCapacityProviderRequestSchema,
    DeleteCapacityProviderResponse: DeleteCapacityProviderResponseSchema,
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
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113DeletecapacityproviderModel.DeleteCapacityProviderHeaders,
      body: 'DeleteCapacityProviderRequest',
      response: {
        200: 'DeleteCapacityProviderResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes the specified capacity provider.</p> <note> <p>The <code>FARGATE</code> and <code>FARGATE_SPOT</code> capacity providers are reserved and can't be deleted. You can disassociate them from a cluster using either the <a>PutClusterCapacityProviders</a> API or by deleting the cluster.</p> </note> <p>Prior to a capacity provider being deleted, the capacity provider must be removed from the capacity provider strategy from all services. The <a>UpdateService</a> API can be used to remove a capacity provider from a service's capacity provider strategy. When updating a service, the <code>forceNewDeployment</code> option can be used to ensure that any tasks using the Amazon EC2 instance capacity provided by the capacity provider are transitioned to use the capacity from the remaining capacity providers. Only capacity providers that aren't associated with a cluster can be deleted. To remove a capacity provider from a cluster, you can either use <a>PutClusterCapacityProviders</a> or delete the cluster.</p>",
        operationId: 'DeleteCapacityProvider',
      },
    },
  )
