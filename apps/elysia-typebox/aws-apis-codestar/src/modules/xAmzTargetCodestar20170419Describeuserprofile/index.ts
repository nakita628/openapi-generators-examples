import { Elysia } from 'elysia'
import {
  CreatedTimestampSchema,
  DescribeUserProfileRequestSchema,
  DescribeUserProfileResultSchema,
  EmailSchema,
  LastModifiedTimestampSchema,
  SshPublicKeySchema,
  UserArnSchema,
  UserProfileDisplayNameSchema,
  UserProfileNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419DescribeuserprofileModel } from './model'

export const xAmzTargetCodestar20170419Describeuserprofile = new Elysia()
  .model({
    CreatedTimestamp: CreatedTimestampSchema,
    DescribeUserProfileRequest: DescribeUserProfileRequestSchema,
    DescribeUserProfileResult: DescribeUserProfileResultSchema,
    Email: EmailSchema,
    LastModifiedTimestamp: LastModifiedTimestampSchema,
    SshPublicKey: SshPublicKeySchema,
    UserArn: UserArnSchema,
    UserProfileDisplayName: UserProfileDisplayNameSchema,
    UserProfileNotFoundException: UserProfileNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419DescribeuserprofileModel.DescribeUserProfileHeaders,
    body: 'DescribeUserProfileRequest',
    response: {
      200: 'DescribeUserProfileResult',
      480: 'UserProfileNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Describes a user in AWS CodeStar and the user attributes across all projects.',
      operationId: 'DescribeUserProfile',
    },
  })
