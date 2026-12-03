import { Elysia } from 'elysia'
import {
  DescribeDirectConnectGatewaysRequestSchema,
  DescribeDirectConnectGatewaysResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewaySchema,
  DirectConnectGatewayIdSchema,
  DirectConnectGatewayListSchema,
  DirectConnectGatewayNameSchema,
  DirectConnectGatewayStateSchema,
  DirectConnectServerExceptionSchema,
  LongAsnSchema,
  MaxResultSetSizeSchema,
  OwnerAccountSchema,
  PaginationTokenSchema,
  StateChangeErrorSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribedirectconnectgatewaysModel } from './model'

export const xAmzTargetOvertureserviceDescribedirectconnectgateways = new Elysia()
  .model({
    DescribeDirectConnectGatewaysRequest: DescribeDirectConnectGatewaysRequestSchema,
    DescribeDirectConnectGatewaysResult: DescribeDirectConnectGatewaysResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGateway: DirectConnectGatewaySchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectGatewayList: DirectConnectGatewayListSchema,
    DirectConnectGatewayName: DirectConnectGatewayNameSchema,
    DirectConnectGatewayState: DirectConnectGatewayStateSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    LongAsn: LongAsnSchema,
    MaxResultSetSize: MaxResultSetSizeSchema,
    OwnerAccount: OwnerAccountSchema,
    PaginationToken: PaginationTokenSchema,
    StateChangeError: StateChangeErrorSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeDirectConnectGateways', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOvertureserviceDescribedirectconnectgatewaysModel.DescribeDirectConnectGatewaysHeaders,
    body: 'DescribeDirectConnectGatewaysRequest',
    response: {
      200: 'DescribeDirectConnectGatewaysResult',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        'Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned.',
      operationId: 'DescribeDirectConnectGateways',
    },
  })
