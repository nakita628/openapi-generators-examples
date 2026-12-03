import { Elysia, t } from 'elysia'
import { ActionModifytransitgatewayprefixlistreferenceModel } from './model'

export const actionModifytransitgatewayprefixlistreference = new Elysia()
  .get('/#Action=ModifyTransitGatewayPrefixListReference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifytransitgatewayprefixlistreferenceModel.GET_ModifyTransitGatewayPrefixListReferenceQuery,
    headers:
      ActionModifytransitgatewayprefixlistreferenceModel.GET_ModifyTransitGatewayPrefixListReferenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
      operationId: 'GET_ModifyTransitGatewayPrefixListReference',
    },
  })
  .post('/#Action=ModifyTransitGatewayPrefixListReference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifytransitgatewayprefixlistreferenceModel.POST_ModifyTransitGatewayPrefixListReferenceQuery,
    headers:
      ActionModifytransitgatewayprefixlistreferenceModel.POST_ModifyTransitGatewayPrefixListReferenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
      operationId: 'POST_ModifyTransitGatewayPrefixListReference',
    },
  })
