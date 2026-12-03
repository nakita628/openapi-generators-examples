import { Elysia, t } from 'elysia'
import {
  ConfigurationSchema,
  InsufficientPermissionsExceptionSchema,
  MaxActiveResourcesExceededExceptionSchema,
  NoRunningConfigurationRecorderExceptionSchema,
  PutResourceConfigRequestSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  ResourceTypeStringSchema,
  SchemaVersionIdSchema,
  TagsSchema,
  ValidationExceptionSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutresourceconfigModel } from './model'

export const xAmzTargetStarlingdoveservicePutresourceconfig = new Elysia()
  .model({
    Configuration: ConfigurationSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    MaxActiveResourcesExceededException: MaxActiveResourcesExceededExceptionSchema,
    NoRunningConfigurationRecorderException: NoRunningConfigurationRecorderExceptionSchema,
    PutResourceConfigRequest: PutResourceConfigRequestSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    ResourceTypeString: ResourceTypeStringSchema,
    SchemaVersionId: SchemaVersionIdSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutResourceConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveservicePutresourceconfigModel.PutResourceConfigHeaders,
    body: 'PutResourceConfigRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'InsufficientPermissionsException',
      482: 'NoRunningConfigurationRecorderException',
      483: 'MaxActiveResourcesExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. </p> <note> <p>The custom resource type must be registered with CloudFormation. This API accepts the configuration item registered with CloudFormation.</p> <p>When you call this API, Config only stores configuration state of the resource provided in the request. This API does not change or remediate the configuration of the resource. </p> <p>Write-only schema properites are not recorded as part of the published configuration item.</p> </note>',
      operationId: 'PutResourceConfig',
    },
  })
