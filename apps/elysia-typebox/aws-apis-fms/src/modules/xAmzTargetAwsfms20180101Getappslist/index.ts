import { Elysia } from 'elysia'
import {
  AppSchema,
  AppsListSchema,
  AppsListDataSchema,
  BooleanSchema,
  GetAppsListRequestSchema,
  GetAppsListResponseSchema,
  IPPortNumberSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ListIdSchema,
  PreviousAppsListSchema,
  ProtocolSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TimeStampSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetappslistModel } from './model'

export const xAmzTargetAwsfms20180101Getappslist = new Elysia()
  .model({
    App: AppSchema,
    AppsList: AppsListSchema,
    AppsListData: AppsListDataSchema,
    Boolean: BooleanSchema,
    GetAppsListRequest: GetAppsListRequestSchema,
    GetAppsListResponse: GetAppsListResponseSchema,
    IPPortNumber: IPPortNumberSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListId: ListIdSchema,
    PreviousAppsList: PreviousAppsListSchema,
    Protocol: ProtocolSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimeStamp: TimeStampSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetAppsList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetappslistModel.GetAppsListHeaders,
    body: 'GetAppsListRequest',
    response: {
      200: 'GetAppsListResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Returns information about the specified Firewall Manager applications list.',
      operationId: 'GetAppsList',
    },
  })
