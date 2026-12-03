import { Elysia, t } from 'elysia'
import { ActionDeleteegressonlyinternetgatewayModel } from './model'

export const actionDeleteegressonlyinternetgateway = new Elysia()
  .get('/#Action=DeleteEgressOnlyInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteegressonlyinternetgatewayModel.GET_DeleteEgressOnlyInternetGatewayQuery,
    headers: ActionDeleteegressonlyinternetgatewayModel.GET_DeleteEgressOnlyInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an egress-only internet gateway.',
      operationId: 'GET_DeleteEgressOnlyInternetGateway',
    },
  })
  .post('/#Action=DeleteEgressOnlyInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteegressonlyinternetgatewayModel.POST_DeleteEgressOnlyInternetGatewayQuery,
    headers: ActionDeleteegressonlyinternetgatewayModel.POST_DeleteEgressOnlyInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an egress-only internet gateway.',
      operationId: 'POST_DeleteEgressOnlyInternetGateway',
    },
  })
