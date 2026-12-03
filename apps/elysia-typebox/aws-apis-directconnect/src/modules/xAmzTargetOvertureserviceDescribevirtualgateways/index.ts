import { Elysia } from 'elysia'
import {
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  VirtualGatewaySchema,
  VirtualGatewayIdSchema,
  VirtualGatewayListSchema,
  VirtualGatewayStateSchema,
  VirtualGatewaysSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribevirtualgatewaysModel } from './model'

export const xAmzTargetOvertureserviceDescribevirtualgateways = new Elysia()
  .model({
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    VirtualGateway: VirtualGatewaySchema,
    VirtualGatewayId: VirtualGatewayIdSchema,
    VirtualGatewayList: VirtualGatewayListSchema,
    VirtualGatewayState: VirtualGatewayStateSchema,
    VirtualGateways: VirtualGatewaysSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeVirtualGateways', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribevirtualgatewaysModel.DescribeVirtualGatewaysHeaders,
    response: {
      200: 'VirtualGateways',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the virtual private gateways owned by the Amazon Web Services account.</p> <p>You can create one or more Direct Connect private virtual interfaces linked to a virtual private gateway.</p>',
      operationId: 'DescribeVirtualGateways',
    },
  })
