import { Elysia, t } from 'elysia'
import {
  CreateDeviceFleetRequestSchema,
  DeviceFleetDescriptionSchema,
  EdgeOutputConfigSchema,
  EdgePresetDeploymentTypeSchema,
  EnableIotRoleAliasSchema,
  EntityNameSchema,
  KmsKeyIdSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  RoleArnSchema,
  S3UriSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatedevicefleetModel } from './model'

export const xAmzTargetSagemakerCreatedevicefleet = new Elysia()
  .model({
    CreateDeviceFleetRequest: CreateDeviceFleetRequestSchema,
    DeviceFleetDescription: DeviceFleetDescriptionSchema,
    EdgeOutputConfig: EdgeOutputConfigSchema,
    EdgePresetDeploymentType: EdgePresetDeploymentTypeSchema,
    EnableIotRoleAlias: EnableIotRoleAliasSchema,
    EntityName: EntityNameSchema,
    KmsKeyId: KmsKeyIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    RoleArn: RoleArnSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateDeviceFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatedevicefleetModel.CreateDeviceFleetHeaders,
    body: 'CreateDeviceFleetRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceLimitExceeded' },
    detail: { tags: [], description: 'Creates a device fleet.', operationId: 'CreateDeviceFleet' },
  })
