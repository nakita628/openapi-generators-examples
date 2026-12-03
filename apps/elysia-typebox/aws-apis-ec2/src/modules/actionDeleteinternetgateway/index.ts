import { Elysia, t } from 'elysia'
import { ActionDeleteinternetgatewayModel } from './model'

export const actionDeleteinternetgateway = new Elysia()
  .get('/#Action=DeleteInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinternetgatewayModel.GET_DeleteInternetGatewayQuery,
    headers: ActionDeleteinternetgatewayModel.GET_DeleteInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
      operationId: 'GET_DeleteInternetGateway',
    },
  })
  .post('/#Action=DeleteInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinternetgatewayModel.POST_DeleteInternetGatewayQuery,
    headers: ActionDeleteinternetgatewayModel.POST_DeleteInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
      operationId: 'POST_DeleteInternetGateway',
    },
  })
