import { Elysia } from 'elysia'
import {
  DescribeMyUserProfileResultSchema,
  SelfUserProfileSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribemyuserprofileModel } from './model'

export const xAmzTargetOpsworks20130218Describemyuserprofile = new Elysia()
  .model({
    DescribeMyUserProfileResult: DescribeMyUserProfileResultSchema,
    SelfUserProfile: SelfUserProfileSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribemyuserprofileModel.DescribeMyUserProfileHeaders,
    response: { 200: 'DescribeMyUserProfileResult' },
    detail: {
      tags: [],
      description:
        '<p>Describes a user\'s SSH information.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeMyUserProfile',
    },
  })
