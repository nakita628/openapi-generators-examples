import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  CIDRSchema,
  CreateDirectConnectGatewayAssociationRequestSchema,
  CreateDirectConnectGatewayAssociationResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationSchema,
  DirectConnectGatewayAssociationIdSchema,
  DirectConnectGatewayAssociationStateSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  GatewayIdToAssociateSchema,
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
import { XAmzTargetOvertureserviceCreatedirectconnectgatewayassociationModel } from './model'

export const xAmzTargetOvertureserviceCreatedirectconnectgatewayassociation = new Elysia()
  .model({
    AssociatedGateway: AssociatedGatewaySchema,
    CIDR: CIDRSchema,
    CreateDirectConnectGatewayAssociationRequest:
      CreateDirectConnectGatewayAssociationRequestSchema,
    CreateDirectConnectGatewayAssociationResult: CreateDirectConnectGatewayAssociationResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAssociation: DirectConnectGatewayAssociationSchema,
    DirectConnectGatewayAssociationId: DirectConnectGatewayAssociationIdSchema,
    DirectConnectGatewayAssociationState: DirectConnectGatewayAssociationStateSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    GatewayIdToAssociate: GatewayIdToAssociateSchema,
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
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceCreatedirectconnectgatewayassociationModel.CreateDirectConnectGatewayAssociationHeaders,
      body: 'CreateDirectConnectGatewayAssociationRequest',
      response: {
        200: 'CreateDirectConnectGatewayAssociationResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          'Creates an association between a Direct Connect gateway and a virtual private gateway. The virtual private gateway must be attached to a VPC and must not be associated with another Direct Connect gateway.',
        operationId: 'CreateDirectConnectGatewayAssociation',
      },
    },
  )
