import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewaypolicytableentriesModel } from './model'

export const actionGettransitgatewaypolicytableentries = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayPolicyTableEntries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewaypolicytableentriesModel.GET_GetTransitGatewayPolicyTableEntriesQuery,
    headers:
      ActionGettransitgatewaypolicytableentriesModel.GET_GetTransitGatewayPolicyTableEntriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of transit gateway policy table entries.',
      operationId: 'GET_GetTransitGatewayPolicyTableEntries',
    },
  })
  .post('/#Action=GetTransitGatewayPolicyTableEntries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewaypolicytableentriesModel.POST_GetTransitGatewayPolicyTableEntriesQuery,
    headers:
      ActionGettransitgatewaypolicytableentriesModel.POST_GetTransitGatewayPolicyTableEntriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of transit gateway policy table entries.',
      operationId: 'POST_GetTransitGatewayPolicyTableEntries',
    },
  })
