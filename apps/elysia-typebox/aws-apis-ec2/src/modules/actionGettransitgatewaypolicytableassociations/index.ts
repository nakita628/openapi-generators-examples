import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewaypolicytableassociationsModel } from './model'

export const actionGettransitgatewaypolicytableassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayPolicyTableAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewaypolicytableassociationsModel.GET_GetTransitGatewayPolicyTableAssociationsQuery,
    headers:
      ActionGettransitgatewaypolicytableassociationsModel.GET_GetTransitGatewayPolicyTableAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets a list of the transit gateway policy table associations.',
      operationId: 'GET_GetTransitGatewayPolicyTableAssociations',
    },
  })
  .post('/#Action=GetTransitGatewayPolicyTableAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewaypolicytableassociationsModel.POST_GetTransitGatewayPolicyTableAssociationsQuery,
    headers:
      ActionGettransitgatewaypolicytableassociationsModel.POST_GetTransitGatewayPolicyTableAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets a list of the transit gateway policy table associations.',
      operationId: 'POST_GetTransitGatewayPolicyTableAssociations',
    },
  })
