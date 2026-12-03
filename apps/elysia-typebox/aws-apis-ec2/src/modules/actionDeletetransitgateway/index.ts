import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayModel } from './model'

export const actionDeletetransitgateway = new Elysia()
  .get('/#Action=DeleteTransitGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayModel.GET_DeleteTransitGatewayQuery,
    headers: ActionDeletetransitgatewayModel.GET_DeleteTransitGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified transit gateway.',
      operationId: 'GET_DeleteTransitGateway',
    },
  })
  .post('/#Action=DeleteTransitGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayModel.POST_DeleteTransitGatewayQuery,
    headers: ActionDeletetransitgatewayModel.POST_DeleteTransitGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified transit gateway.',
      operationId: 'POST_DeleteTransitGateway',
    },
  })
