import { Elysia, t } from 'elysia'
import {
  DeleteProtocolsListRequestSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ListIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DeleteprotocolslistModel } from './model'

export const xAmzTargetAwsfms20180101Deleteprotocolslist = new Elysia()
  .model({
    DeleteProtocolsListRequest: DeleteProtocolsListRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListId: ListIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101DeleteprotocolslistModel.DeleteProtocolsListHeaders,
    body: 'DeleteProtocolsListRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Permanently deletes an Firewall Manager protocols list.',
      operationId: 'DeleteProtocolsList',
    },
  })
