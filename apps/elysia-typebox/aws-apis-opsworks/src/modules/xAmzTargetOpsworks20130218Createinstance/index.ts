import { Elysia } from 'elysia'
import {
  ArchitectureSchema,
  AutoScalingTypeSchema,
  BlockDeviceMappingSchema,
  BlockDeviceMappingsSchema,
  BooleanSchema,
  CreateInstanceRequestSchema,
  CreateInstanceResultSchema,
  EbsBlockDeviceSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  RootDeviceTypeSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
  VolumeTypeSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218CreateinstanceModel } from './model'

export const xAmzTargetOpsworks20130218Createinstance = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    AutoScalingType: AutoScalingTypeSchema,
    BlockDeviceMapping: BlockDeviceMappingSchema,
    BlockDeviceMappings: BlockDeviceMappingsSchema,
    Boolean: BooleanSchema,
    CreateInstanceRequest: CreateInstanceRequestSchema,
    CreateInstanceResult: CreateInstanceResultSchema,
    EbsBlockDevice: EbsBlockDeviceSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RootDeviceType: RootDeviceTypeSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
    VolumeType: VolumeTypeSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.CreateInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218CreateinstanceModel.CreateInstanceHeaders,
    body: 'CreateInstanceRequest',
    response: {
      200: 'CreateInstanceResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an instance in a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html">Adding an Instance to a Layer</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CreateInstance',
    },
  })
