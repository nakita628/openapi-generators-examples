import { Elysia } from 'elysia'
import {
  AssociatedGatewaySchema,
  CIDRSchema,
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
  UpdateDirectConnectGatewayAssociationRequestSchema,
  UpdateDirectConnectGatewayAssociationResultSchema,
  VirtualGatewayIdSchema,
  VirtualGatewayRegionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceUpdatedirectconnectgatewayassociationModel } from './model'

export const xAmzTargetOvertureserviceUpdatedirectconnectgatewayassociation = new Elysia()
  .model({
    AssociatedGateway: AssociatedGatewaySchema,
    CIDR: CIDRSchema,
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
    UpdateDirectConnectGatewayAssociationRequest:
      UpdateDirectConnectGatewayAssociationRequestSchema,
    UpdateDirectConnectGatewayAssociationResult: UpdateDirectConnectGatewayAssociationResultSchema,
    VirtualGatewayId: VirtualGatewayIdSchema,
    VirtualGatewayRegion: VirtualGatewayRegionSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceUpdatedirectconnectgatewayassociationModel.UpdateDirectConnectGatewayAssociationHeaders,
      body: 'UpdateDirectConnectGatewayAssociationRequest',
      response: {
        200: 'UpdateDirectConnectGatewayAssociationResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the specified attributes of the Direct Connect gateway association.</p> <p>Add or remove prefixes from the association.</p>',
        operationId: 'UpdateDirectConnectGatewayAssociation',
      },
    },
  )
