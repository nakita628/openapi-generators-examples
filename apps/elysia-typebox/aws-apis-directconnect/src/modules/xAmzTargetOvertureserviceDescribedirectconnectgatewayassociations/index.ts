import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  AssociatedGatewayIdSchema,
  CIDRSchema,
  DescribeDirectConnectGatewayAssociationsRequestSchema,
  DescribeDirectConnectGatewayAssociationsResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationSchema,
  DirectConnectGatewayAssociationIdSchema,
  DirectConnectGatewayAssociationListSchema,
  DirectConnectGatewayAssociationStateSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  GatewayIdentifierSchema,
  GatewayTypeSchema,
  MaxResultSetSizeSchema,
  OwnerAccountSchema,
  PaginationTokenSchema,
  RegionSchema,
  RouteFilterPrefixSchema,
  RouteFilterPrefixListSchema,
  StateChangeErrorSchema,
  VirtualGatewayIdSchema,
  VirtualGatewayRegionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribedirectconnectgatewayassociationsModel } from './model'

export const xAmzTargetOvertureserviceDescribedirectconnectgatewayassociations = new Elysia()
  .model({
    AssociatedGateway: AssociatedGatewaySchema,
    AssociatedGatewayId: AssociatedGatewayIdSchema,
    CIDR: CIDRSchema,
    DescribeDirectConnectGatewayAssociationsRequest:
      DescribeDirectConnectGatewayAssociationsRequestSchema,
    DescribeDirectConnectGatewayAssociationsResult:
      DescribeDirectConnectGatewayAssociationsResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAssociation: DirectConnectGatewayAssociationSchema,
    DirectConnectGatewayAssociationId: DirectConnectGatewayAssociationIdSchema,
    DirectConnectGatewayAssociationList: DirectConnectGatewayAssociationListSchema,
    DirectConnectGatewayAssociationState: DirectConnectGatewayAssociationStateSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    GatewayIdentifier: GatewayIdentifierSchema,
    GatewayType: GatewayTypeSchema,
    MaxResultSetSize: MaxResultSetSizeSchema,
    OwnerAccount: OwnerAccountSchema,
    PaginationToken: PaginationTokenSchema,
    Region: RegionSchema,
    RouteFilterPrefix: RouteFilterPrefixSchema,
    RouteFilterPrefixList: RouteFilterPrefixListSchema,
    StateChangeError: StateChangeErrorSchema,
    VirtualGatewayId: VirtualGatewayIdSchema,
    VirtualGatewayRegion: VirtualGatewayRegionSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceDescribedirectconnectgatewayassociationsModel.DescribeDirectConnectGatewayAssociationsHeaders,
      body: 'DescribeDirectConnectGatewayAssociationsRequest',
      response: {
        200: 'DescribeDirectConnectGatewayAssociationsResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the associations between your Direct Connect gateways and virtual private gateways and transit gateways. You must specify one of the following:</p> <ul> <li> <p>A Direct Connect gateway</p> <p>The response contains all virtual private gateways and transit gateways associated with the Direct Connect gateway.</p> </li> <li> <p>A virtual private gateway</p> <p>The response contains the Direct Connect gateway.</p> </li> <li> <p>A transit gateway</p> <p>The response contains the Direct Connect gateway.</p> </li> <li> <p>A Direct Connect gateway and a virtual private gateway</p> <p>The response contains the association between the Direct Connect gateway and virtual private gateway.</p> </li> <li> <p>A Direct Connect gateway and a transit gateway</p> <p>The response contains the association between the Direct Connect gateway and transit gateway.</p> </li> </ul>',
        operationId: 'DescribeDirectConnectGatewayAssociations',
      },
    },
  )
