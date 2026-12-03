import { Elysia } from 'elysia'
import {
  ArchitectureSchema,
  AutoScalingTypeSchema,
  BlockDeviceMappingSchema,
  BlockDeviceMappingsSchema,
  BooleanSchema,
  DateTimeSchema,
  DescribeInstancesRequestSchema,
  DescribeInstancesResultSchema,
  EbsBlockDeviceSchema,
  InstanceSchema,
  InstancesSchema,
  IntegerSchema,
  ReportedOsSchema,
  ResourceNotFoundExceptionSchema,
  RootDeviceTypeSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
  VirtualizationTypeSchema,
  VolumeTypeSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeinstancesModel } from './model'

export const xAmzTargetOpsworks20130218Describeinstances = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    AutoScalingType: AutoScalingTypeSchema,
    BlockDeviceMapping: BlockDeviceMappingSchema,
    BlockDeviceMappings: BlockDeviceMappingsSchema,
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    DescribeInstancesRequest: DescribeInstancesRequestSchema,
    DescribeInstancesResult: DescribeInstancesResultSchema,
    EbsBlockDevice: EbsBlockDeviceSchema,
    Instance: InstanceSchema,
    Instances: InstancesSchema,
    Integer: IntegerSchema,
    ReportedOs: ReportedOsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RootDeviceType: RootDeviceTypeSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
    VirtualizationType: VirtualizationTypeSchema,
    VolumeType: VolumeTypeSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeInstances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribeinstancesModel.DescribeInstancesHeaders,
    body: 'DescribeInstancesRequest',
    response: {
      200: 'DescribeInstancesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Requests a description of a set of instances.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeInstances',
    },
  })
