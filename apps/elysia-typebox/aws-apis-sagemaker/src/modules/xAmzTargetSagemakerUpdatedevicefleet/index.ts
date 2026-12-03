import { Elysia, t } from 'elysia'
import {
  DeviceFleetDescriptionSchema,
  EdgeOutputConfigSchema,
  EdgePresetDeploymentTypeSchema,
  EnableIotRoleAliasSchema,
  EntityNameSchema,
  KmsKeyIdSchema,
  ResourceInUseSchema,
  RoleArnSchema,
  S3UriSchema,
  StringSchema,
  UpdateDeviceFleetRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatedevicefleetModel } from './model'

export const xAmzTargetSagemakerUpdatedevicefleet = new Elysia()
  .model({
    DeviceFleetDescription: DeviceFleetDescriptionSchema,
    EdgeOutputConfig: EdgeOutputConfigSchema,
    EdgePresetDeploymentType: EdgePresetDeploymentTypeSchema,
    EnableIotRoleAlias: EnableIotRoleAliasSchema,
    EntityName: EntityNameSchema,
    KmsKeyId: KmsKeyIdSchema,
    ResourceInUse: ResourceInUseSchema,
    RoleArn: RoleArnSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    UpdateDeviceFleetRequest: UpdateDeviceFleetRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateDeviceFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatedevicefleetModel.UpdateDeviceFleetHeaders,
    body: 'UpdateDeviceFleetRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse' },
    detail: {
      tags: [],
      description: 'Updates a fleet of devices.',
      operationId: 'UpdateDeviceFleet',
    },
  })
