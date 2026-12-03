import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  CIDRSchema,
  DeleteDirectConnectGatewayAssociationRequestSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAssociationSchema,
  DirectConnectGatewayAssociationIdSchema,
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
import { XAmzTargetOvertureserviceDeletedirectconnectgatewayassociationModel } from './model'

export const xAmzTargetOvertureserviceDeletedirectconnectgatewayassociation = new Elysia()
  .model({
    AssociatedGateway: AssociatedGatewaySchema,
    CIDR: CIDRSchema,
    DeleteDirectConnectGatewayAssociationRequest:
      DeleteDirectConnectGatewayAssociationRequestSchema,
    DeleteDirectConnectGatewayAssociationResult: DeleteDirectConnectGatewayAssociationResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAssociation: DirectConnectGatewayAssociationSchema,
    DirectConnectGatewayAssociationId: DirectConnectGatewayAssociationIdSchema,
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
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceDeletedirectconnectgatewayassociationModel.DeleteDirectConnectGatewayAssociationHeaders,
      body: 'DeleteDirectConnectGatewayAssociationRequest',
      response: {
        200: 'DeleteDirectConnectGatewayAssociationResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the association between the specified Direct Connect gateway and virtual private gateway.</p> <p>We recommend that you specify the <code>associationID</code> to delete the association. Alternatively, if you own virtual gateway and a Direct Connect gateway association, you can specify the <code>virtualGatewayId</code> and <code>directConnectGatewayId</code> to delete an association.</p>',
        operationId: 'DeleteDirectConnectGatewayAssociation',
      },
    },
  )
