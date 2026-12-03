import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  AssociatedGatewayIdSchema,
  CIDRSchema,
  DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
  DescribeDirectConnectGatewayAssociationProposalsResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationProposalSchema,
  DirectConnectGatewayAssociationProposalIdSchema,
  DirectConnectGatewayAssociationProposalListSchema,
  DirectConnectGatewayAssociationProposalStateSchema,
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
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribedirectconnectgatewayassociationproposalsModel } from './model'

export const xAmzTargetOvertureserviceDescribedirectconnectgatewayassociationproposals =
  new Elysia()
    .model({
      AssociatedGateway: AssociatedGatewaySchema,
      AssociatedGatewayId: AssociatedGatewayIdSchema,
      CIDR: CIDRSchema,
      DescribeDirectConnectGatewayAssociationProposalsRequest:
        DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
      DescribeDirectConnectGatewayAssociationProposalsResult:
        DescribeDirectConnectGatewayAssociationProposalsResultSchema,
      DirectConnectClientException: DirectConnectClientExceptionSchema,
      DirectConnectGatewayAssociationProposal: DirectConnectGatewayAssociationProposalSchema,
      DirectConnectGatewayAssociationProposalId: DirectConnectGatewayAssociationProposalIdSchema,
      DirectConnectGatewayAssociationProposalList:
        DirectConnectGatewayAssociationProposalListSchema,
      DirectConnectGatewayAssociationProposalState:
        DirectConnectGatewayAssociationProposalStateSchema,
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
    })
    .post(
      '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetOvertureserviceDescribedirectconnectgatewayassociationproposalsModel.DescribeDirectConnectGatewayAssociationProposalsHeaders,
        body: 'DescribeDirectConnectGatewayAssociationProposalsRequest',
        response: {
          200: 'DescribeDirectConnectGatewayAssociationProposalsResult',
          480: 'DirectConnectServerException',
          481: 'DirectConnectClientException',
        },
        detail: {
          tags: [],
          description:
            'Describes one or more association proposals for connection between a virtual private gateway or transit gateway and a Direct Connect gateway. ',
          operationId: 'DescribeDirectConnectGatewayAssociationProposals',
        },
      },
    )
