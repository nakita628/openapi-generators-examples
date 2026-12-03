import { Elysia } from 'elysia'
import {
  AppDetailsSchema,
  AppListSchema,
  AppNameSchema,
  AppSortKeySchema,
  AppStatusSchema,
  AppTypeSchema,
  CreationTimeSchema,
  DomainIdSchema,
  ListAppsRequestSchema,
  ListAppsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortOrderSchema,
  SpaceNameSchema,
  UserProfileNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListappsModel } from './model'

export const xAmzTargetSagemakerListapps = new Elysia()
  .model({
    AppDetails: AppDetailsSchema,
    AppList: AppListSchema,
    AppName: AppNameSchema,
    AppSortKey: AppSortKeySchema,
    AppStatus: AppStatusSchema,
    AppType: AppTypeSchema,
    CreationTime: CreationTimeSchema,
    DomainId: DomainIdSchema,
    ListAppsRequest: ListAppsRequestSchema,
    ListAppsResponse: ListAppsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    SpaceName: SpaceNameSchema,
    UserProfileName: UserProfileNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListApps', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListappsModel.ListAppsQuery,
    headers: XAmzTargetSagemakerListappsModel.ListAppsHeaders,
    body: 'ListAppsRequest',
    response: { 200: 'ListAppsResponse' },
    detail: { tags: [], description: 'Lists apps.', operationId: 'ListApps' },
  })
