import { Elysia } from 'elysia'
import {
  BGPPeerIdSchema,
  BGPPeerIdListSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  EndTimeSchema,
  FailureTestHistoryStatusSchema,
  OwnerAccountSchema,
  StartTimeSchema,
  StopBgpFailoverTestRequestSchema,
  StopBgpFailoverTestResponseSchema,
  TestDurationSchema,
  TestIdSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceTestHistorySchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceStopbgpfailovertestModel } from './model'

export const xAmzTargetOvertureserviceStopbgpfailovertest = new Elysia()
  .model({
    BGPPeerId: BGPPeerIdSchema,
    BGPPeerIdList: BGPPeerIdListSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    EndTime: EndTimeSchema,
    FailureTestHistoryStatus: FailureTestHistoryStatusSchema,
    OwnerAccount: OwnerAccountSchema,
    StartTime: StartTimeSchema,
    StopBgpFailoverTestRequest: StopBgpFailoverTestRequestSchema,
    StopBgpFailoverTestResponse: StopBgpFailoverTestResponseSchema,
    TestDuration: TestDurationSchema,
    TestId: TestIdSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceTestHistory: VirtualInterfaceTestHistorySchema,
  })
  .post('/#X-Amz-Target=OvertureService.StopBgpFailoverTest', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceStopbgpfailovertestModel.StopBgpFailoverTestHeaders,
    body: 'StopBgpFailoverTestRequest',
    response: {
      200: 'StopBgpFailoverTestResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description: 'Stops the virtual interface failover test.',
      operationId: 'StopBgpFailoverTest',
    },
  })
