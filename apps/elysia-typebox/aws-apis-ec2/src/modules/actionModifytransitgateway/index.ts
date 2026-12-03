import { Elysia, t } from 'elysia'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  StringSchema,
  TransitGatewayCidrBlockStringListSchema,
  TransitGatewayRouteTableIdSchema,
  VpnEcmpSupportValueSchema,
} from '../../components/schemas'
import { ActionModifytransitgatewayModel } from './model'

export const actionModifytransitgateway = new Elysia()
  .model({
    AutoAcceptSharedAttachmentsValue: AutoAcceptSharedAttachmentsValueSchema,
    DefaultRouteTableAssociationValue: DefaultRouteTableAssociationValueSchema,
    DefaultRouteTablePropagationValue: DefaultRouteTablePropagationValueSchema,
    DnsSupportValue: DnsSupportValueSchema,
    Long: LongSchema,
    String: StringSchema,
    TransitGatewayCidrBlockStringList: TransitGatewayCidrBlockStringListSchema,
    TransitGatewayRouteTableId: TransitGatewayRouteTableIdSchema,
    VpnEcmpSupportValue: VpnEcmpSupportValueSchema,
  })
  .get('/#Action=ModifyTransitGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytransitgatewayModel.GET_ModifyTransitGatewayQuery,
    headers: ActionModifytransitgatewayModel.GET_ModifyTransitGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified.',
      operationId: 'GET_ModifyTransitGateway',
    },
  })
  .post('/#Action=ModifyTransitGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytransitgatewayModel.POST_ModifyTransitGatewayQuery,
    headers: ActionModifytransitgatewayModel.POST_ModifyTransitGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified.',
      operationId: 'POST_ModifyTransitGateway',
    },
  })
