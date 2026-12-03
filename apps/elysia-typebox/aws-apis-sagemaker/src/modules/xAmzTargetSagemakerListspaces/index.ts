import { Elysia } from 'elysia'
import {
  CreationTimeSchema,
  DomainIdSchema,
  LastModifiedTimeSchema,
  ListSpacesRequestSchema,
  ListSpacesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortOrderSchema,
  SpaceDetailsSchema,
  SpaceListSchema,
  SpaceNameSchema,
  SpaceSortKeySchema,
  SpaceStatusSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListspacesModel } from './model'

export const xAmzTargetSagemakerListspaces = new Elysia()
  .model({
    CreationTime: CreationTimeSchema,
    DomainId: DomainIdSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListSpacesRequest: ListSpacesRequestSchema,
    ListSpacesResponse: ListSpacesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    SpaceDetails: SpaceDetailsSchema,
    SpaceList: SpaceListSchema,
    SpaceName: SpaceNameSchema,
    SpaceSortKey: SpaceSortKeySchema,
    SpaceStatus: SpaceStatusSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListSpaces', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListspacesModel.ListSpacesQuery,
    headers: XAmzTargetSagemakerListspacesModel.ListSpacesHeaders,
    body: 'ListSpacesRequest',
    response: { 200: 'ListSpacesResponse' },
    detail: { tags: [], description: 'Lists spaces.', operationId: 'ListSpaces' },
  })
