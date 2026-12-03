import { Elysia, t } from 'elysia'
import { ActionDeletecustomergatewayModel } from './model'

export const actionDeletecustomergateway = new Elysia()
  .get('/#Action=DeleteCustomerGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecustomergatewayModel.GET_DeleteCustomerGatewayQuery,
    headers: ActionDeletecustomergatewayModel.GET_DeleteCustomerGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
      operationId: 'GET_DeleteCustomerGateway',
    },
  })
  .post('/#Action=DeleteCustomerGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecustomergatewayModel.POST_DeleteCustomerGatewayQuery,
    headers: ActionDeletecustomergatewayModel.POST_DeleteCustomerGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
      operationId: 'POST_DeleteCustomerGateway',
    },
  })
