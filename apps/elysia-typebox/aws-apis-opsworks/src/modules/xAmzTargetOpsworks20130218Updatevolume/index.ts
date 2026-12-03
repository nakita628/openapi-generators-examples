import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StringSchema,
  UpdateVolumeRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdatevolumeModel } from './model'

export const xAmzTargetOpsworks20130218Updatevolume = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    UpdateVolumeRequest: UpdateVolumeRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdatevolumeModel.UpdateVolumeHeaders,
    body: 'UpdateVolumeRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates an Amazon EBS volume\'s name or mount point. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateVolume',
    },
  })
