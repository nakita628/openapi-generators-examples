import { Elysia } from 'elysia'
import {
  ListAssociatedFleetsRequestSchema,
  ListAssociatedFleetsResultSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceListassociatedfleetsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceListassociatedfleets = new Elysia()
  .model({
    ListAssociatedFleetsRequest: ListAssociatedFleetsRequestSchema,
    ListAssociatedFleetsResult: ListAssociatedFleetsResultSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceListassociatedfleetsModel.ListAssociatedFleetsHeaders,
    body: 'ListAssociatedFleetsRequest',
    response: { 200: 'ListAssociatedFleetsResult' },
    detail: {
      tags: [],
      description: 'Retrieves the name of the fleet that is associated with the specified stack.',
      operationId: 'ListAssociatedFleets',
    },
  })
