import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  DomainIdSchema,
  LastModifiedTimeSchema,
  ListUserProfilesRequestSchema,
  ListUserProfilesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortOrderSchema,
  UserProfileDetailsSchema,
  UserProfileListSchema,
  UserProfileNameSchema,
  UserProfileSortKeySchema,
  UserProfileStatusSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListuserprofilesModel } from './model'

export const xAmzTargetSagemakerListuserprofiles = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    DomainId: DomainIdSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListUserProfilesRequest: ListUserProfilesRequestSchema,
    ListUserProfilesResponse: ListUserProfilesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    UserProfileDetails: UserProfileDetailsSchema,
    UserProfileList: UserProfileListSchema,
    UserProfileName: UserProfileNameSchema,
    UserProfileSortKey: UserProfileSortKeySchema,
    UserProfileStatus: UserProfileStatusSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListUserProfiles', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListuserprofilesModel.ListUserProfilesQuery,
    headers: XAmzTargetSagemakerListuserprofilesModel.ListUserProfilesHeaders,
    body: 'ListUserProfilesRequest',
    response: { 200: 'ListUserProfilesResponse' },
    detail: { tags: [], description: 'Lists user profiles.', operationId: 'ListUserProfiles' },
  })
