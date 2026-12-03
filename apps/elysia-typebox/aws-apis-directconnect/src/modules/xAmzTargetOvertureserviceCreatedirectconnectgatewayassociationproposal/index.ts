import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  CIDRSchema,
  CreateDirectConnectGatewayAssociationProposalRequestSchema,
  CreateDirectConnectGatewayAssociationProposalResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationProposalSchema,
  DirectConnectGatewayAssociationProposalIdSchema,
  DirectConnectGatewayAssociationProposalStateSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  GatewayIdToAssociateSchema,
  GatewayIdentifierSchema,
  GatewayTypeSchema,
  OwnerAccountSchema,
  RegionSchema,
  RouteFilterPrefixSchema,
  RouteFilterPrefixListSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceCreatedirectconnectgatewayassociationproposalModel } from './model'

export const xAmzTargetOvertureserviceCreatedirectconnectgatewayassociationproposal = new Elysia()
  .model({
    AssociatedGateway: AssociatedGatewaySchema,
    CIDR: CIDRSchema,
    CreateDirectConnectGatewayAssociationProposalRequest:
      CreateDirectConnectGatewayAssociationProposalRequestSchema,
    CreateDirectConnectGatewayAssociationProposalResult:
      CreateDirectConnectGatewayAssociationProposalResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAssociationProposal: DirectConnectGatewayAssociationProposalSchema,
    DirectConnectGatewayAssociationProposalId: DirectConnectGatewayAssociationProposalIdSchema,
    DirectConnectGatewayAssociationProposalState:
      DirectConnectGatewayAssociationProposalStateSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    GatewayIdToAssociate: GatewayIdToAssociateSchema,
    GatewayIdentifier: GatewayIdentifierSchema,
    GatewayType: GatewayTypeSchema,
    OwnerAccount: OwnerAccountSchema,
    Region: RegionSchema,
    RouteFilterPrefix: RouteFilterPrefixSchema,
    RouteFilterPrefixList: RouteFilterPrefixListSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceCreatedirectconnectgatewayassociationproposalModel.CreateDirectConnectGatewayAssociationProposalHeaders,
      body: 'CreateDirectConnectGatewayAssociationProposalRequest',
      response: {
        200: 'CreateDirectConnectGatewayAssociationProposalResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway.</p> <p>You can associate a Direct Connect gateway and virtual private gateway or transit gateway that is owned by any Amazon Web Services account. </p>',
        operationId: 'CreateDirectConnectGatewayAssociationProposal',
      },
    },
  )
