import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccountIdSchema,
  AvailabilityZoneSchema,
  AwsRegionSchema,
  BaseConfigurationItemSchema,
  BaseConfigurationItemsSchema,
  BatchGetResourceConfigRequestSchema,
  BatchGetResourceConfigResponseSchema,
  ConfigurationSchema,
  ConfigurationItemCaptureTimeSchema,
  ConfigurationItemStatusSchema,
  ConfigurationStateIdSchema,
  NoAvailableConfigurationRecorderExceptionSchema,
  ResourceCreationTimeSchema,
  ResourceIdSchema,
  ResourceKeySchema,
  ResourceKeysSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  SupplementaryConfigurationSchema,
  SupplementaryConfigurationValueSchema,
  ValidationExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceBatchgetresourceconfigModel } from './model'

export const xAmzTargetStarlingdoveserviceBatchgetresourceconfig = new Elysia()
  .model({
    ARN: ARNSchema,
    AccountId: AccountIdSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    AwsRegion: AwsRegionSchema,
    BaseConfigurationItem: BaseConfigurationItemSchema,
    BaseConfigurationItems: BaseConfigurationItemsSchema,
    BatchGetResourceConfigRequest: BatchGetResourceConfigRequestSchema,
    BatchGetResourceConfigResponse: BatchGetResourceConfigResponseSchema,
    Configuration: ConfigurationSchema,
    ConfigurationItemCaptureTime: ConfigurationItemCaptureTimeSchema,
    ConfigurationItemStatus: ConfigurationItemStatusSchema,
    ConfigurationStateId: ConfigurationStateIdSchema,
    NoAvailableConfigurationRecorderException: NoAvailableConfigurationRecorderExceptionSchema,
    ResourceCreationTime: ResourceCreationTimeSchema,
    ResourceId: ResourceIdSchema,
    ResourceKey: ResourceKeySchema,
    ResourceKeys: ResourceKeysSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    SupplementaryConfiguration: SupplementaryConfigurationSchema,
    SupplementaryConfigurationValue: SupplementaryConfigurationValueSchema,
    ValidationException: ValidationExceptionSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceBatchgetresourceconfigModel.BatchGetResourceConfigHeaders,
    body: 'BatchGetResourceConfigRequest',
    response: {
      200: 'BatchGetResourceConfigResponse',
      480: 'ValidationException',
      481: 'NoAvailableConfigurationRecorderException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the <code>BaseConfigurationItem</code> for one or more requested resources. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceKeys list. </p> <note> <ul> <li> <p>The API does not return results for deleted resources.</p> </li> <li> <p> The API does not return any tags for the requested resources. This information is filtered out of the supplementaryConfiguration section of the API response.</p> </li> </ul> </note>',
      operationId: 'BatchGetResourceConfig',
    },
  })
