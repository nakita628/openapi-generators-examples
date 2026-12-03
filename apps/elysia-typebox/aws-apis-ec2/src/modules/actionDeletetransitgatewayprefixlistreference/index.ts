import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayprefixlistreferenceModel } from './model'

export const actionDeletetransitgatewayprefixlistreference = new Elysia()
  .get('/#Action=DeleteTransitGatewayPrefixListReference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewayprefixlistreferenceModel.GET_DeleteTransitGatewayPrefixListReferenceQuery,
    headers:
      ActionDeletetransitgatewayprefixlistreferenceModel.GET_DeleteTransitGatewayPrefixListReferenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
      operationId: 'GET_DeleteTransitGatewayPrefixListReference',
    },
  })
  .post('/#Action=DeleteTransitGatewayPrefixListReference', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletetransitgatewayprefixlistreferenceModel.POST_DeleteTransitGatewayPrefixListReferenceQuery,
    headers:
      ActionDeletetransitgatewayprefixlistreferenceModel.POST_DeleteTransitGatewayPrefixListReferenceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
      operationId: 'POST_DeleteTransitGatewayPrefixListReference',
    },
  })
