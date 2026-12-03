import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribePermissionsRequestSchema,
  DescribePermissionsResultSchema,
  PermissionSchema,
  PermissionsSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribepermissionsModel } from './model'

export const xAmzTargetOpsworks20130218Describepermissions = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribePermissionsRequest: DescribePermissionsRequestSchema,
    DescribePermissionsResult: DescribePermissionsResultSchema,
    Permission: PermissionSchema,
    Permissions: PermissionsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribePermissions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribepermissionsModel.DescribePermissionsHeaders,
    body: 'DescribePermissionsRequest',
    response: {
      200: 'DescribePermissionsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the permissions for a specified stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribePermissions',
    },
  })
