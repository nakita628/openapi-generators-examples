import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccountIdSchema,
  AggregateResourceIdentifierSchema,
  AvailabilityZoneSchema,
  AwsRegionSchema,
  BaseConfigurationItemSchema,
  BaseConfigurationItemsSchema,
  BatchGetAggregateResourceConfigRequestSchema,
  BatchGetAggregateResourceConfigResponseSchema,
  ConfigurationSchema,
  ConfigurationAggregatorNameSchema,
  ConfigurationItemCaptureTimeSchema,
  ConfigurationItemStatusSchema,
  ConfigurationStateIdSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  ResourceCreationTimeSchema,
  ResourceIdSchema,
  ResourceIdentifiersListSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  SupplementaryConfigurationSchema,
  SupplementaryConfigurationValueSchema,
  UnprocessedResourceIdentifierListSchema,
  ValidationExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceBatchgetaggregateresourceconfigModel } from './model'

export const xAmzTargetStarlingdoveserviceBatchgetaggregateresourceconfig = new Elysia()
  .model({
    ARN: ARNSchema,
    AccountId: AccountIdSchema,
    AggregateResourceIdentifier: AggregateResourceIdentifierSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    AwsRegion: AwsRegionSchema,
    BaseConfigurationItem: BaseConfigurationItemSchema,
    BaseConfigurationItems: BaseConfigurationItemsSchema,
    BatchGetAggregateResourceConfigRequest: BatchGetAggregateResourceConfigRequestSchema,
    BatchGetAggregateResourceConfigResponse: BatchGetAggregateResourceConfigResponseSchema,
    Configuration: ConfigurationSchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    ConfigurationItemCaptureTime: ConfigurationItemCaptureTimeSchema,
    ConfigurationItemStatus: ConfigurationItemStatusSchema,
    ConfigurationStateId: ConfigurationStateIdSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    ResourceCreationTime: ResourceCreationTimeSchema,
    ResourceId: ResourceIdSchema,
    ResourceIdentifiersList: ResourceIdentifiersListSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    SupplementaryConfiguration: SupplementaryConfigurationSchema,
    SupplementaryConfigurationValue: SupplementaryConfigurationValueSchema,
    UnprocessedResourceIdentifierList: UnprocessedResourceIdentifierListSchema,
    ValidationException: ValidationExceptionSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceBatchgetaggregateresourceconfigModel.BatchGetAggregateResourceConfigHeaders,
      body: 'BatchGetAggregateResourceConfigRequest',
      response: {
        200: 'BatchGetAggregateResourceConfigResponse',
        480: 'ValidationException',
        481: 'NoSuchConfigurationAggregatorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty <code>unprocessedResourceIdentifiers</code> list. </p> <note> <ul> <li> <p>The API does not return results for deleted resources.</p> </li> <li> <p> The API does not return tags and relationships.</p> </li> </ul> </note>',
        operationId: 'BatchGetAggregateResourceConfig',
      },
    },
  )
