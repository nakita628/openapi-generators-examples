import { Elysia } from 'elysia'
import {
  BooleanSchema,
  GetProtocolsListRequestSchema,
  GetProtocolsListResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ListIdSchema,
  PreviousProtocolsListSchema,
  ProtocolSchema,
  ProtocolsListSchema,
  ProtocolsListDataSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TimeStampSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetprotocolslistModel } from './model'

export const xAmzTargetAwsfms20180101Getprotocolslist = new Elysia()
  .model({
    Boolean: BooleanSchema,
    GetProtocolsListRequest: GetProtocolsListRequestSchema,
    GetProtocolsListResponse: GetProtocolsListResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListId: ListIdSchema,
    PreviousProtocolsList: PreviousProtocolsListSchema,
    Protocol: ProtocolSchema,
    ProtocolsList: ProtocolsListSchema,
    ProtocolsListData: ProtocolsListDataSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimeStamp: TimeStampSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetprotocolslistModel.GetProtocolsListHeaders,
    body: 'GetProtocolsListRequest',
    response: {
      200: 'GetProtocolsListResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Returns information about the specified Firewall Manager protocols list.',
      operationId: 'GetProtocolsList',
    },
  })
