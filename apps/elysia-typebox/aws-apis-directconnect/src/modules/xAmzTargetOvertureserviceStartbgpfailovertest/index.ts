import { Elysia } from 'elysia'
import {
  BGPPeerIdSchema,
  BGPPeerIdListSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  EndTimeSchema,
  FailureTestHistoryStatusSchema,
  OwnerAccountSchema,
  StartBgpFailoverTestRequestSchema,
  StartBgpFailoverTestResponseSchema,
  StartTimeSchema,
  TestDurationSchema,
  TestIdSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceTestHistorySchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceStartbgpfailovertestModel } from './model'

export const xAmzTargetOvertureserviceStartbgpfailovertest = new Elysia()
  .model({
    BGPPeerId: BGPPeerIdSchema,
    BGPPeerIdList: BGPPeerIdListSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    EndTime: EndTimeSchema,
    FailureTestHistoryStatus: FailureTestHistoryStatusSchema,
    OwnerAccount: OwnerAccountSchema,
    StartBgpFailoverTestRequest: StartBgpFailoverTestRequestSchema,
    StartBgpFailoverTestResponse: StartBgpFailoverTestResponseSchema,
    StartTime: StartTimeSchema,
    TestDuration: TestDurationSchema,
    TestId: TestIdSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceTestHistory: VirtualInterfaceTestHistorySchema,
  })
  .post('/#X-Amz-Target=OvertureService.StartBgpFailoverTest', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceStartbgpfailovertestModel.StartBgpFailoverTestHeaders,
    body: 'StartBgpFailoverTestRequest',
    response: {
      200: 'StartBgpFailoverTestResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts the virtual interface failover test that verifies your configuration meets your resiliency requirements by placing the BGP peering session in the DOWN state. You can then send traffic to verify that there are no outages.</p> <p>You can run the test on public, private, transit, and hosted virtual interfaces.</p> <p>You can use <a href="https://docs.aws.amazon.com/directconnect/latest/APIReference/API_ListVirtualInterfaceTestHistory.html">ListVirtualInterfaceTestHistory</a> to view the virtual interface test history.</p> <p>If you need to stop the test before the test interval completes, use <a href="https://docs.aws.amazon.com/directconnect/latest/APIReference/API_StopBgpFailoverTest.html">StopBgpFailoverTest</a>.</p>',
      operationId: 'StartBgpFailoverTest',
    },
  })
