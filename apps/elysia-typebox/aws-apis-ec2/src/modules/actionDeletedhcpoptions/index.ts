import { Elysia, t } from 'elysia'
import { ActionDeletedhcpoptionsModel } from './model'

export const actionDeletedhcpoptions = new Elysia()
  .get('/#Action=DeleteDhcpOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedhcpoptionsModel.GET_DeleteDhcpOptionsQuery,
    headers: ActionDeletedhcpoptionsModel.GET_DeleteDhcpOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC.',
      operationId: 'GET_DeleteDhcpOptions',
    },
  })
  .post('/#Action=DeleteDhcpOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedhcpoptionsModel.POST_DeleteDhcpOptionsQuery,
    headers: ActionDeletedhcpoptionsModel.POST_DeleteDhcpOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified set of DHCP options. You must disassociate the set of DHCP options before you can delete it. You can disassociate the set of DHCP options by associating either a new set of options or the default set of options with the VPC.',
      operationId: 'POST_DeleteDhcpOptions',
    },
  })
