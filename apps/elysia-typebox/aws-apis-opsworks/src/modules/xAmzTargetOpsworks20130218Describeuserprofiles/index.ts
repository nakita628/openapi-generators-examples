import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeUserProfilesRequestSchema,
  DescribeUserProfilesResultSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  UserProfileSchema,
  UserProfilesSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeuserprofilesModel } from './model'

export const xAmzTargetOpsworks20130218Describeuserprofiles = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeUserProfilesRequest: DescribeUserProfilesRequestSchema,
    DescribeUserProfilesResult: DescribeUserProfilesResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    UserProfile: UserProfileSchema,
    UserProfiles: UserProfilesSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribeuserprofilesModel.DescribeUserProfilesHeaders,
    body: 'DescribeUserProfilesRequest',
    response: {
      200: 'DescribeUserProfilesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describe specified users.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeUserProfiles',
    },
  })
