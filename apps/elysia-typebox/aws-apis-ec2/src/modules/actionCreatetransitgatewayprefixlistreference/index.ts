import { Elysia, t } from 'elysia'
import { ActionCreatetransitgatewayprefixlistreferenceModel } from './model'

export const actionCreatetransitgatewayprefixlistreference = new Elysia()
  .get('/#Action=CreateTransitGatewayPrefixListReference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewayprefixlistreferenceModel.GET_CreateTransitGatewayPrefixListReferenceQuery,
    headers:
      ActionCreatetransitgatewayprefixlistreferenceModel.GET_CreateTransitGatewayPrefixListReferenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a reference (route) to a prefix list in a specified transit gateway route table.',
      operationId: 'GET_CreateTransitGatewayPrefixListReference',
    },
  })
  .post('/#Action=CreateTransitGatewayPrefixListReference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatetransitgatewayprefixlistreferenceModel.POST_CreateTransitGatewayPrefixListReferenceQuery,
    headers:
      ActionCreatetransitgatewayprefixlistreferenceModel.POST_CreateTransitGatewayPrefixListReferenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a reference (route) to a prefix list in a specified transit gateway route table.',
      operationId: 'POST_CreateTransitGatewayPrefixListReference',
    },
  })
