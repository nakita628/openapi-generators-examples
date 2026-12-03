import { Elysia } from 'elysia'
import {
  AcceptDirectConnectGatewayAssociationProposalRequestSchema,
  AcceptDirectConnectGatewayAssociationProposalResultSchema,
  AssociatedGatewaySchema,
  CIDRSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationSchema,
  DirectConnectGatewayAssociationIdSchema,
  DirectConnectGatewayAssociationProposalIdSchema,
  DirectConnectGatewayAssociationStateSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  GatewayIdentifierSchema,
  GatewayTypeSchema,
  OwnerAccountSchema,
  RegionSchema,
  RouteFilterPrefixSchema,
  RouteFilterPrefixListSchema,
  StateChangeErrorSchema,
  VirtualGatewayIdSchema,
  VirtualGatewayRegionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceAcceptdirectconnectgatewayassociationproposalModel } from './model'

export const xAmzTargetOvertureserviceAcceptdirectconnectgatewayassociationproposal = new Elysia()
  .model({
    AcceptDirectConnectGatewayAssociationProposalRequest:
      AcceptDirectConnectGatewayAssociationProposalRequestSchema,
    AcceptDirectConnectGatewayAssociationProposalResult:
      AcceptDirectConnectGatewayAssociationProposalResultSchema,
    AssociatedGateway: AssociatedGatewaySchema,
    CIDR: CIDRSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAssociation: DirectConnectGatewayAssociationSchema,
    DirectConnectGatewayAssociationId: DirectConnectGatewayAssociationIdSchema,
    DirectConnectGatewayAssociationProposalId: DirectConnectGatewayAssociationProposalIdSchema,
    DirectConnectGatewayAssociationState: DirectConnectGatewayAssociationStateSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    GatewayIdentifier: GatewayIdentifierSchema,
    GatewayType: GatewayTypeSchema,
    OwnerAccount: OwnerAccountSchema,
    Region: RegionSchema,
    RouteFilterPrefix: RouteFilterPrefixSchema,
    RouteFilterPrefixList: RouteFilterPrefixListSchema,
    StateChangeError: StateChangeErrorSchema,
    VirtualGatewayId: VirtualGatewayIdSchema,
    VirtualGatewayRegion: VirtualGatewayRegionSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceAcceptdirectconnectgatewayassociationproposalModel.AcceptDirectConnectGatewayAssociationProposalHeaders,
      body: 'AcceptDirectConnectGatewayAssociationProposalRequest',
      response: {
        200: 'AcceptDirectConnectGatewayAssociationProposalResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          'Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct Connect gateway.',
        operationId: 'AcceptDirectConnectGatewayAssociationProposal',
      },
    },
  )
