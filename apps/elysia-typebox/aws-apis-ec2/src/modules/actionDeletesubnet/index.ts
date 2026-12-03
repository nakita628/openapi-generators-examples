import { Elysia, t } from 'elysia'
import { ActionDeletesubnetModel } from './model'

export const actionDeletesubnet = new Elysia()
  .get('/#Action=DeleteSubnet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesubnetModel.GET_DeleteSubnetQuery,
    headers: ActionDeletesubnetModel.GET_DeleteSubnetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
      operationId: 'GET_DeleteSubnet',
    },
  })
  .post('/#Action=DeleteSubnet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesubnetModel.POST_DeleteSubnetQuery,
    headers: ActionDeletesubnetModel.POST_DeleteSubnetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
      operationId: 'POST_DeleteSubnet',
    },
  })
