import { Elysia } from 'elysia'
import {
  ListAssociatedStacksRequestSchema,
  ListAssociatedStacksResultSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceListassociatedstacksModel } from './model'

export const xAmzTargetPhotonadminproxyserviceListassociatedstacks = new Elysia()
  .model({
    ListAssociatedStacksRequest: ListAssociatedStacksRequestSchema,
    ListAssociatedStacksResult: ListAssociatedStacksResultSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceListassociatedstacksModel.ListAssociatedStacksHeaders,
    body: 'ListAssociatedStacksRequest',
    response: { 200: 'ListAssociatedStacksResult' },
    detail: {
      tags: [],
      description: 'Retrieves the name of the stack with which the specified fleet is associated.',
      operationId: 'ListAssociatedStacks',
    },
  })
