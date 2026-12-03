import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StringSchema,
  UnassignVolumeRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UnassignvolumeModel } from './model'

export const xAmzTargetOpsworks20130218Unassignvolume = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    UnassignVolumeRequest: UnassignVolumeRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UnassignVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UnassignvolumeModel.UnassignVolumeHeaders,
    body: 'UnassignVolumeRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Unassigns an assigned Amazon EBS volume. The volume remains registered with the stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UnassignVolume',
    },
  })
