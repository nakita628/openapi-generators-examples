import { Elysia } from 'elysia'
import {
  EmailSchema,
  InvalidNextTokenExceptionSchema,
  ListUserProfilesRequestSchema,
  ListUserProfilesResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  SshPublicKeySchema,
  UserArnSchema,
  UserProfileDisplayNameSchema,
  UserProfileSummarySchema,
  UserProfilesListSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419ListuserprofilesModel } from './model'

export const xAmzTargetCodestar20170419Listuserprofiles = new Elysia()
  .model({
    Email: EmailSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListUserProfilesRequest: ListUserProfilesRequestSchema,
    ListUserProfilesResult: ListUserProfilesResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    SshPublicKey: SshPublicKeySchema,
    UserArn: UserArnSchema,
    UserProfileDisplayName: UserProfileDisplayNameSchema,
    UserProfileSummary: UserProfileSummarySchema,
    UserProfilesList: UserProfilesListSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.ListUserProfiles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419ListuserprofilesModel.ListUserProfilesHeaders,
    body: 'ListUserProfilesRequest',
    response: {
      200: 'ListUserProfilesResult',
      480: 'InvalidNextTokenException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all the user profiles configured for your AWS account in AWS CodeStar.',
      operationId: 'ListUserProfiles',
    },
  })
