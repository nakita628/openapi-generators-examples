import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  CIDRSchema,
  DeleteDirectConnectGatewayAssociationProposalRequestSchema,
  DeleteDirectConnectGatewayAssociationProposalResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationProposalSchema,
  DirectConnectGatewayAssociationProposalIdSchema,
  DirectConnectGatewayAssociationProposalStateSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  GatewayIdentifierSchema,
  GatewayTypeSchema,
  OwnerAccountSchema,
  RegionSchema,
  RouteFilterPrefixSchema,
  RouteFilterPrefixListSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDeletedirectconnectgatewayassociationproposalModel } from './model'

export const xAmzTargetOvertureserviceDeletedirectconnectgatewayassociationproposal = new Elysia()
  .model({
    AssociatedGateway: AssociatedGatewaySchema,
    CIDR: CIDRSchema,
    DeleteDirectConnectGatewayAssociationProposalRequest:
      DeleteDirectConnectGatewayAssociationProposalRequestSchema,
    DeleteDirectConnectGatewayAssociationProposalResult:
      DeleteDirectConnectGatewayAssociationProposalResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAssociationProposal: DirectConnectGatewayAssociationProposalSchema,
    DirectConnectGatewayAssociationProposalId: DirectConnectGatewayAssociationProposalIdSchema,
    DirectConnectGatewayAssociationProposalState:
      DirectConnectGatewayAssociationProposalStateSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    GatewayIdentifier: GatewayIdentifierSchema,
    GatewayType: GatewayTypeSchema,
    OwnerAccount: OwnerAccountSchema,
    Region: RegionSchema,
    RouteFilterPrefix: RouteFilterPrefixSchema,
    RouteFilterPrefixList: RouteFilterPrefixListSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceDeletedirectconnectgatewayassociationproposalModel.DeleteDirectConnectGatewayAssociationProposalHeaders,
      body: 'DeleteDirectConnectGatewayAssociationProposalRequest',
      response: {
        200: 'DeleteDirectConnectGatewayAssociationProposalResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the association proposal request between the specified Direct Connect gateway and virtual private gateway or transit gateway.',
        operationId: 'DeleteDirectConnectGatewayAssociationProposal',
      },
    },
  )
