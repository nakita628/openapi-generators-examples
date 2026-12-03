import { Elysia } from 'elysia'
import {
  DescribeDeviceFleetRequestSchema,
  DescribeDeviceFleetResponseSchema,
  DeviceFleetArnSchema,
  DeviceFleetDescriptionSchema,
  EdgeOutputConfigSchema,
  EdgePresetDeploymentTypeSchema,
  EntityNameSchema,
  IotRoleAliasSchema,
  KmsKeyIdSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  S3UriSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribedevicefleetModel } from './model'

export const xAmzTargetSagemakerDescribedevicefleet = new Elysia()
  .model({
    DescribeDeviceFleetRequest: DescribeDeviceFleetRequestSchema,
    DescribeDeviceFleetResponse: DescribeDeviceFleetResponseSchema,
    DeviceFleetArn: DeviceFleetArnSchema,
    DeviceFleetDescription: DeviceFleetDescriptionSchema,
    EdgeOutputConfig: EdgeOutputConfigSchema,
    EdgePresetDeploymentType: EdgePresetDeploymentTypeSchema,
    EntityName: EntityNameSchema,
    IotRoleAlias: IotRoleAliasSchema,
    KmsKeyId: KmsKeyIdSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeDeviceFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribedevicefleetModel.DescribeDeviceFleetHeaders,
    body: 'DescribeDeviceFleetRequest',
    response: { 200: 'DescribeDeviceFleetResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'A description of the fleet the device belongs to.',
      operationId: 'DescribeDeviceFleet',
    },
  })
