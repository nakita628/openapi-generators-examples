import { Elysia } from 'elysia'
import {
  RegisterVolumeRequestSchema,
  RegisterVolumeResultSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218RegistervolumeModel } from './model'

export const xAmzTargetOpsworks20130218Registervolume = new Elysia()
  .model({
    RegisterVolumeRequest: RegisterVolumeRequestSchema,
    RegisterVolumeResult: RegisterVolumeResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.RegisterVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218RegistervolumeModel.RegisterVolumeHeaders,
    body: 'RegisterVolumeRequest',
    response: {
      200: 'RegisterVolumeResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers an Amazon EBS volume with a specified stack. A volume can be registered with only one stack at a time. If the volume is already registered, you must first deregister it by calling <a>DeregisterVolume</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'RegisterVolume',
    },
  })
