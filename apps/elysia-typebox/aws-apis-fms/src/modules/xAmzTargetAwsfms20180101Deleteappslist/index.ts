import { Elysia, t } from 'elysia'
import {
  DeleteAppsListRequestSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ListIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DeleteappslistModel } from './model'

export const xAmzTargetAwsfms20180101Deleteappslist = new Elysia()
  .model({
    DeleteAppsListRequest: DeleteAppsListRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListId: ListIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.DeleteAppsList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101DeleteappslistModel.DeleteAppsListHeaders,
    body: 'DeleteAppsListRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Permanently deletes an Firewall Manager applications list.',
      operationId: 'DeleteAppsList',
    },
  })
