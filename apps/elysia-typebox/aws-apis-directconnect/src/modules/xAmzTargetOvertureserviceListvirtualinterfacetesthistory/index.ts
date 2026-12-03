import { Elysia } from 'elysia'
import {
  BGPPeerIdSchema,
  BGPPeerIdListSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  EndTimeSchema,
  FailureTestHistoryStatusSchema,
  ListVirtualInterfaceTestHistoryRequestSchema,
  ListVirtualInterfaceTestHistoryResponseSchema,
  MaxResultSetSizeSchema,
  OwnerAccountSchema,
  PaginationTokenSchema,
  StartTimeSchema,
  TestDurationSchema,
  TestIdSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceTestHistorySchema,
  VirtualInterfaceTestHistoryListSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceListvirtualinterfacetesthistoryModel } from './model'

export const xAmzTargetOvertureserviceListvirtualinterfacetesthistory = new Elysia()
  .model({
    BGPPeerId: BGPPeerIdSchema,
    BGPPeerIdList: BGPPeerIdListSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    EndTime: EndTimeSchema,
    FailureTestHistoryStatus: FailureTestHistoryStatusSchema,
    ListVirtualInterfaceTestHistoryRequest: ListVirtualInterfaceTestHistoryRequestSchema,
    ListVirtualInterfaceTestHistoryResponse: ListVirtualInterfaceTestHistoryResponseSchema,
    MaxResultSetSize: MaxResultSetSizeSchema,
    OwnerAccount: OwnerAccountSchema,
    PaginationToken: PaginationTokenSchema,
    StartTime: StartTimeSchema,
    TestDuration: TestDurationSchema,
    TestId: TestIdSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceTestHistory: VirtualInterfaceTestHistorySchema,
    VirtualInterfaceTestHistoryList: VirtualInterfaceTestHistoryListSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceListvirtualinterfacetesthistoryModel.ListVirtualInterfaceTestHistoryHeaders,
      body: 'ListVirtualInterfaceTestHistoryRequest',
      response: {
        200: 'ListVirtualInterfaceTestHistoryResponse',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description: 'Lists the virtual interface failover test history.',
        operationId: 'ListVirtualInterfaceTestHistory',
      },
    },
  )
