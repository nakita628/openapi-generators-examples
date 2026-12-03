import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGettransitgatewayprefixlistreferencesModel } from './model'

export const actionGettransitgatewayprefixlistreferences = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetTransitGatewayPrefixListReferences', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayprefixlistreferencesModel.GET_GetTransitGatewayPrefixListReferencesQuery,
    headers:
      ActionGettransitgatewayprefixlistreferencesModel.GET_GetTransitGatewayPrefixListReferencesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the prefix list references in a specified transit gateway route table.',
      operationId: 'GET_GetTransitGatewayPrefixListReferences',
    },
  })
  .post('/#Action=GetTransitGatewayPrefixListReferences', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGettransitgatewayprefixlistreferencesModel.POST_GetTransitGatewayPrefixListReferencesQuery,
    headers:
      ActionGettransitgatewayprefixlistreferencesModel.POST_GetTransitGatewayPrefixListReferencesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the prefix list references in a specified transit gateway route table.',
      operationId: 'POST_GetTransitGatewayPrefixListReferences',
    },
  })
